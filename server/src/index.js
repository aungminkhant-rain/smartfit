require("dotenv").config();
const path = require("path");
const express = require("express");
const cors = require("cors");
const Groq = require("groq-sdk");

const app = express();

const PORT = process.env.PORT || 5001;
const NODE_ENV = process.env.NODE_ENV || "development";

// Dev CORS: allow Vite + common localhost ports
const allowedOrigins = new Set([
    "http://localhost:5173",
    "http://127.0.0.1:5173",
    "http://localhost:3000",
    "http://127.0.0.1:3000",
]);

app.use(
    cors({
        origin: (origin, cb) => {
            if (!origin) return cb(null, true); // Postman/curl
            if (NODE_ENV === "production") return cb(null, true);
            return allowedOrigins.has(origin) ? cb(null, true) : cb(null, false);
        },
        credentials: true,
    })
);

app.use(express.json({ limit: "2mb" }));

// Health check
app.get("/api/health", (_req, res) => {
    res.json({ ok: true, env: NODE_ENV });
});

// Groq client
const groq = new Groq({ apiKey: process.env.GROQ_API_KEY });

/**
 * POST /api/measure
 * Body: { heightFt, heightIn, weightLbs, bodyType, clothingType }
 * Returns: { success: true, data: { ...measurements } }
 */
app.post("/api/measure", async (req, res) => {
    const { heightFt, heightIn, weightLbs, bodyType, clothingType } = req.body || {};

    if (!heightFt || !weightLbs || !bodyType || !clothingType) {
        return res.status(400).json({
            success: false,
            error: "Missing required fields: heightFt, weightLbs, bodyType, clothingType",
        });
    }

    try {
        let fields = "chest, waist, shoulder, sleeve, coat_length";
        if (clothingType === "dress") {
            fields = "bust, waist, hips, shoulder, sleeve, dress_length";
        }

        const prompt = `Act as a master tailor. Generate bespoke measurements (inches) for a ${clothingType}.
Client Profile: Height ${heightFt}ft ${heightIn || 0}in, Weight ${weightLbs}lbs, Body: ${bodyType}.
Provide estimates for: ${fields}.
Return ONLY raw JSON object: {"field_name": value}`;

        const completion = await groq.chat.completions.create({
            messages: [{ role: "user", content: prompt }],
            model: "llama-3.3-70b-versatile",
            response_format: { type: "json_object" },
            temperature: 0.6,
            max_tokens: 500,
        });

        const content = completion?.choices?.[0]?.message?.content || "{}";
        const parsed = JSON.parse(content);

        return res.json({ success: true, data: parsed });
    } catch (error) {
        return res.status(500).json({
            success: false,
            error: error?.message || "Server error",
        });
    }
});

/**
 * POST /api/style-advice
 * Body:
 * {
 *   messages: [{ role: "user"|"assistant"|"ai", content: "..." }, ...],
 *   context: {
 *     garmentType, clothingType, fitType, fabricStyle, garmentColorName,
 *     measurements: { ... }
 *   }
 * }
 * Returns: { reply: "..." }
 */
app.post("/api/style-advice", async (req, res) => {
    try {
        if (!process.env.GROQ_API_KEY) {
            return res.status(500).json({ error: "Missing GROQ_API_KEY in server .env" });
        }

        const { messages, context } = req.body || {};
        if (!Array.isArray(messages) || messages.length === 0) {
            return res.status(400).json({ error: "messages[] is required" });
        }

        // Normalize roles: frontend might send "ai" -> "assistant"
        const normalizedMessages = messages
            .map((m) => {
                const rawRole = String(m?.role || "").toLowerCase();
                const role = rawRole === "assistant" || rawRole === "ai" ? "assistant" : "user";
                const content = String(m?.content || "").trim();
                if (!content) return null;
                return { role, content };
            })
            .filter(Boolean);

        // Context compact
        const garmentType = context?.garmentType || context?.clothingType || "coat";
        const fitType = context?.fitType || "Regular";
        const fabricStyle = context?.fabricStyle || "Wool";
        const colorName = context?.garmentColorName || "Custom";

        const meas = context?.measurements || {};
        const measLine = Object.keys(meas).length
            ? Object.entries(meas)
                .slice(0, 6)
                .map(([k, v]) => `${String(k).replaceAll("_", " ")}: ${v}in`)
                .join(", ")
            : "No measurements provided.";

        const system = `You are SmartFit AI Style Advisor: luxury tailoring + styling expert.
Give specific, practical advice: shirt, tie, shoes, belt, watch, pocket square, accessories, and occasion guidance.
Tone: premium, concise, confident. Ask at most ONE follow-up question at the end if needed.
If asked something unrelated, gently steer back to styling.`;

        const contextMsg = `CURRENT OUTFIT CONTEXT:
- Garment: ${garmentType}
- Fit: ${fitType}
- Fabric: ${fabricStyle}
- Color: ${colorName}
- Measurements: ${measLine}`;

        const completion = await groq.chat.completions.create({
            model: "llama-3.3-70b-versatile",
            messages: [
                { role: "system", content: system },
                { role: "system", content: contextMsg },
                ...normalizedMessages,
            ],
            temperature: 0.7,
            max_tokens: 350,
        });

        const reply = completion?.choices?.[0]?.message?.content?.trim();
        if (!reply) return res.status(500).json({ error: "No reply from Groq" });

        return res.json({ reply });
    } catch (error) {
        return res.status(500).json({ error: error?.message || "Server error" });
    }
});

// Serve frontend build in production (optional)
if (NODE_ENV === "production") {
    // /smartfit/server/src/index.js -> client dist is: /smartfit/client/dist
    const clientDist = path.resolve(__dirname, "../../client/dist");
    app.use(express.static(clientDist));
    app.get("*", (_req, res) => {
        res.sendFile(path.join(clientDist, "index.html"));
    });
}

app.listen(PORT, () => {
    console.log(`🚀 SmartFit server running on http://localhost:${PORT} (${NODE_ENV})`);
});