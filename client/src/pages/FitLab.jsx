import React, { useEffect, useMemo, useRef, useState } from "react";
import { motion } from "framer-motion";
import { SparklesCore } from "../components/ui/SparklesCore";
import {
  ArrowLeft,
  Check,
  Loader2,
  MessageSquare,
  ShoppingBag,
  Scissors,
  Zap,
  Palette,
  Shirt,
  Ruler,
  Lock,
  ArrowRight,
} from "lucide-react";
import { useLocation, useNavigate } from "react-router-dom";
import { useAuthUser } from "../hooks/useAuthUser";

/* UI-only glow */
function Glow({ className }) {
  return (
    <div
      className={`pointer-events-none absolute rounded-full blur-[140px] opacity-30 dark:opacity-20 ${className}`}
      style={{
        background:
          "radial-gradient(circle at center, rgba(181,101,118,0.45), transparent 65%)",
      }}
    />
  );
}

function formatKey(k) {
  return String(k)
    .replaceAll("_", " ")
    .replace(/\b\w/g, (c) => c.toUpperCase());
}

function safeParse(jsonString) {
  try {
    return JSON.parse(jsonString);
  } catch {
    return null;
  }
}

/**
 * Minimal “virtual mannequin” renderer.
 * Luxury layered SVG mannequin + garment overlay that responds to fit + color + measurements.
 */
function VirtualMannequin({ measurements, garmentType = "coat", fitType, garmentColor, fabricStyle }) {
  const chest = Number(measurements?.chest || measurements?.Chest || 40) || 40;
  const waist = Number(measurements?.waist || measurements?.Waist || 32) || 32;
  const shoulder = Number(measurements?.shoulder || measurements?.Shoulder || 18) || 18;

  const fitScale = useMemo(() => {
    if (fitType === "Slim") return 0.92;
    if (fitType === "Relaxed") return 1.07;
    return 1.0;
  }, [fitType]);

  const garmentWidth = useMemo(() => {
    const base = 170;
    const chestBoost = Math.min(Math.max((chest - 38) * 1.2, -10), 18);
    const waistBoost = Math.min(Math.max((waist - 32) * 1.0, -10), 18);
    return (base + chestBoost * 0.65 + waistBoost * 0.35) * fitScale;
  }, [chest, waist, fitScale]);

  const shoulderWidth = useMemo(() => {
    const base = 130;
    const boost = Math.min(Math.max((shoulder - 18) * 4.2, -18), 22);
    return (base + boost) * Math.min(fitScale + 0.02, 1.08);
  }, [shoulder, fitScale]);

  const garmentTypeLabel = garmentType === "dress" ? "Dress" : "Coat";

  const fabricPattern = useMemo(() => {
    switch (fabricStyle) {
      case "Wool":
        return { opacity: 0.18, scale: 1.0, kind: "grain" };
      case "Silk":
        return { opacity: 0.14, scale: 1.15, kind: "sheen" };
      case "Linen":
        return { opacity: 0.16, scale: 1.05, kind: "weave" };
      case "Velvet":
        return { opacity: 0.15, scale: 1.0, kind: "depth" };
      default:
        return { opacity: 0.14, scale: 1.0, kind: "grain" };
    }
  }, [fabricStyle]);

  const highlight = "rgba(255,255,255,0.18)";

  return (
    <div className="relative w-full h-full grid place-items-center">
      <div className="absolute -z-10 inset-0 pointer-events-none">
        <div
          className="absolute left-[10%] top-[10%] h-[320px] w-[320px] rounded-full blur-[120px] opacity-30"
          style={{
            background: "radial-gradient(circle, rgba(212,175,55,0.22), transparent 60%)",
          }}
        />
        <div
          className="absolute right-[6%] bottom-[6%] h-[380px] w-[380px] rounded-full blur-[140px] opacity-25"
          style={{
            background: "radial-gradient(circle, rgba(181,101,118,0.28), transparent 60%)",
          }}
        />
      </div>

      <motion.div
        key={`${fitType}-${garmentColor}-${fabricStyle}-${garmentType}`}
        initial={{ opacity: 0, scale: 0.98, y: 10 }}
        animate={{ opacity: 1, scale: 1, y: 0 }}
        transition={{ duration: 0.5, ease: [0.16, 1, 0.3, 1] }}
        className="relative w-full h-full flex items-center justify-center"
      >
        <svg viewBox="0 0 420 520" className="w-full h-full" aria-label="Virtual mannequin preview">
          <defs>
            <linearGradient id="bgFade" x1="0" y1="0" x2="0" y2="1">
              <stop offset="0%" stopColor="rgba(255,255,255,0.06)" />
              <stop offset="100%" stopColor="rgba(0,0,0,0.10)" />
            </linearGradient>

            <linearGradient id="mannequinSkin" x1="0" y1="0" x2="0" y2="1">
              <stop offset="0%" stopColor="rgba(255,255,255,0.08)" />
              <stop offset="100%" stopColor="rgba(0,0,0,0.35)" />
            </linearGradient>

            <linearGradient id="garmentShade" x1="0" y1="0" x2="1" y2="1">
              <stop offset="0%" stopColor={highlight} />
              <stop offset="45%" stopColor="rgba(255,255,255,0.02)" />
              <stop offset="100%" stopColor="rgba(0,0,0,0.22)" />
            </linearGradient>

            <pattern id="grain" width="60" height="60" patternUnits="userSpaceOnUse">
              <circle cx="10" cy="15" r="1" fill="rgba(255,255,255,0.25)" />
              <circle cx="35" cy="28" r="1" fill="rgba(255,255,255,0.18)" />
              <circle cx="50" cy="44" r="1" fill="rgba(255,255,255,0.22)" />
            </pattern>

            <pattern id="weave" width="26" height="26" patternUnits="userSpaceOnUse">
              <path d="M0 13 H26" stroke="rgba(255,255,255,0.18)" strokeWidth="1" />
              <path d="M13 0 V26" stroke="rgba(255,255,255,0.14)" strokeWidth="1" />
            </pattern>

            <pattern id="sheen" width="140" height="140" patternUnits="userSpaceOnUse">
              <path
                d="M-20 120 L120 -20"
                stroke="rgba(255,255,255,0.18)"
                strokeWidth="10"
                opacity="0.5"
              />
              <path
                d="M10 150 L150 10"
                stroke="rgba(255,255,255,0.10)"
                strokeWidth="10"
                opacity="0.35"
              />
            </pattern>

            <pattern id="depth" width="80" height="80" patternUnits="userSpaceOnUse">
              <circle cx="18" cy="20" r="10" fill="rgba(255,255,255,0.06)" />
              <circle cx="52" cy="50" r="14" fill="rgba(0,0,0,0.10)" />
            </pattern>

            <clipPath id="garmentClip">
              {garmentType === "dress" ? (
                <path
                  d={`
                    M210 140
                    C ${210 - shoulderWidth / 2} 138, ${210 - shoulderWidth / 2} 160, ${210 - shoulderWidth / 2 + 22} 184
                    C ${210 - garmentWidth / 2 + 10} 220, ${210 - garmentWidth / 2} 280, ${210 - garmentWidth / 2 + 18} 356
                    C ${210 - garmentWidth / 2 + 34} 430, ${210 - garmentWidth / 2 + 66} 470, 210 495
                    C ${210 + garmentWidth / 2 - 66} 470, ${210 + garmentWidth / 2 - 34} 430, ${210 + garmentWidth / 2 - 18} 356
                    C ${210 + garmentWidth / 2} 280, ${210 + garmentWidth / 2 - 10} 220, ${210 + shoulderWidth / 2 - 22} 184
                    C ${210 + shoulderWidth / 2} 160, ${210 + shoulderWidth / 2} 138, 210 140
                    Z
                  `}
                />
              ) : (
                <path
                  d={`
                    M210 140
                    C ${210 - shoulderWidth / 2} 140, ${210 - shoulderWidth / 2 - 18} 170, ${210 - shoulderWidth / 2 + 10} 205
                    C ${210 - garmentWidth / 2 + 5} 235, ${210 - garmentWidth / 2} 290, ${210 - garmentWidth / 2 + 8} 360
                    C ${210 - garmentWidth / 2 + 18} 440, ${210 - garmentWidth / 2 + 48} 480, 210 496
                    C ${210 + garmentWidth / 2 - 48} 480, ${210 + garmentWidth / 2 - 18} 440, ${210 + garmentWidth / 2 - 8} 360
                    C ${210 + garmentWidth / 2} 290, ${210 + garmentWidth / 2 - 5} 235, ${210 + shoulderWidth / 2 - 10} 205
                    C ${210 + shoulderWidth / 2 + 18} 170, ${210 + shoulderWidth / 2} 140, 210 140
                    Z
                  `}
                />
              )}
            </clipPath>
          </defs>

          <rect x="0" y="0" width="420" height="520" fill="url(#bgFade)" />

          {/* Mannequin */}
          <g opacity="0.95">
            <circle cx="210" cy="95" r="34" fill="url(#mannequinSkin)" />
            <rect x="195" y="122" width="30" height="20" rx="12" fill="url(#mannequinSkin)" />
            <path
              d={`
                M210 138
                C ${210 - shoulderWidth / 2} 138, ${210 - shoulderWidth / 2 - 10} 170, ${210 - 60} 215
                C ${210 - 78} 260, ${210 - 64} 320, ${210 - 48} 360
                C ${210 - 18} 430, ${210 - 10} 475, 210 495
                C ${210 + 10} 475, ${210 + 18} 430, ${210 + 48} 360
                C ${210 + 64} 320, ${210 + 78} 260, ${210 + 60} 215
                C ${210 + shoulderWidth / 2 + 10} 170, ${210 + shoulderWidth / 2} 138, 210 138
                Z
              `}
              fill="url(#mannequinSkin)"
            />
          </g>

          {/* Garment overlay */}
          <g clipPath="url(#garmentClip)">
            <rect x="0" y="0" width="420" height="520" fill={garmentColor} opacity="0.92" />
            <rect x="0" y="0" width="420" height="520" fill="url(#garmentShade)" opacity="0.55" />

            <g opacity={fabricPattern.opacity} transform={`scale(${fabricPattern.scale})`}>
              {fabricPattern.kind === "grain" && (
                <rect x="0" y="0" width="420" height="520" fill="url(#grain)" />
              )}
              {fabricPattern.kind === "weave" && (
                <rect x="0" y="0" width="420" height="520" fill="url(#weave)" />
              )}
              {fabricPattern.kind === "sheen" && (
                <rect x="0" y="0" width="420" height="520" fill="url(#sheen)" />
              )}
              {fabricPattern.kind === "depth" && (
                <rect x="0" y="0" width="420" height="520" fill="url(#depth)" />
              )}
            </g>

            <path
              d="M210 150 C210 220, 210 330, 210 485"
              stroke="rgba(255,255,255,0.28)"
              strokeWidth="1.5"
              opacity="0.45"
            />
          </g>

          <text
            x="210"
            y="510"
            textAnchor="middle"
            fill="rgba(255,255,255,0.35)"
            fontSize="10"
            fontWeight="700"
            letterSpacing="0.22em"
          >
            {garmentTypeLabel.toUpperCase()} • {fitType.toUpperCase()} • {fabricStyle.toUpperCase()}
          </text>
        </svg>
      </motion.div>
    </div>
  );
}

function fallbackAdvisorReply(context, userText) {
  const color = context?.garmentColorName || "your selected color";
  const fit = context?.fitType || "Regular";
  const garment = context?.garmentType || "outfit";

  const t = userText.toLowerCase();
  if (t.includes("wedding")) {
    return `For a wedding: keep it refined—white shirt, silk tie, polished leather shoes. If your garment is ${color}, choose accessories in neutral tones (cream/white/charcoal) with one metallic accent (silver watch).`;
  }
  if (t.includes("summer")) {
    return `For summer: go lighter—linen pocket square, breathable shirt fabric, loafers. If your garment color is ${color}, try accessories in warm neutrals (tan, sand, off-white).`;
  }
  if (t.includes("tie")) {
    return `Tie advice: if your garment is ${color}, pick a tie either tonal (same family, darker) or neutral (black/charcoal/cream). Small patterns or subtle texture look most premium.`;
  }

  return `For a ${fit.toLowerCase()} ${garment}, I’d pair ${color} with a crisp shirt, minimal leather belt, and clean shoes. Add a watch + subtle pocket square for a premium finish.`;
}

export default function FitLab() {
  const navigate = useNavigate();
  const location = useLocation();
  const { isAuthed } = useAuthUser();

  // Measurements: state first, then localStorage
  const measurementsFromState = location.state?.measurements || null;
  const savedMeasurements = useMemo(
    () => safeParse(sessionStorage.getItem("smartfit_measurements") || ""),
    []
  );
  const measurements = measurementsFromState || savedMeasurements;

  // Garment type from state or saved design
  const garmentTypeFromState = location.state?.clothingType || location.state?.garmentType || null;
  const savedDesign = useMemo(() => safeParse(sessionStorage.getItem("smartfit_design") || ""), []);
  const garmentType = garmentTypeFromState || savedDesign?.clothingType || "coat";

  const hasMeasurements = Boolean(measurements && typeof measurements === "object");

  // Controls
  const [fitType, setFitType] = useState("Slim");
  const [fabricStyle, setFabricStyle] = useState("Wool");
  const [garmentColor, setGarmentColor] = useState("#0b1220"); // midnight navy

  const garmentColorName = useMemo(() => {
    const map = {
      "#0b1220": "Midnight Navy",
      "#1f2937": "Charcoal",
      "#111827": "Deep Black",
      "#5b2a3a": "Burgundy",
      "#2b3a2f": "Forest Green",
      "#c8b09a": "Champagne",
      "#c08497": "Rose Taupe",
      "#b45309": "Amber",
    };
    return map[garmentColor] || "Custom";
  }, [garmentColor]);

  // Chat state
  const [chatInput, setChatInput] = useState("");
  const [isChatLoading, setIsChatLoading] = useState(false);
  const [messages, setMessages] = useState(() => [
    {
      role: "ai",
      text: hasMeasurements
        ? "Hello! I’m your AI Style Advisor. I’ve loaded your fit profile. Adjust your fit and color, then ask me about styling and accessories."
        : "Hello! I’m your AI Style Advisor. To begin, please generate a fit profile in Measurement Lab.",
    },
  ]);
  const messagesEndRef = useRef(null);

  useEffect(() => {
    messagesEndRef.current?.scrollIntoView({ behavior: "smooth" });
  }, [messages, isChatLoading]);

  const context = useMemo(() => {
    return {
      garmentType,
      fitType,
      fabricStyle,
      garmentColor,
      garmentColorName,
      measurements: measurements || null,
    };
  }, [garmentType, fitType, fabricStyle, garmentColor, garmentColorName, measurements]);

  const handleSendMessage = async (e) => {
    e.preventDefault();
    if (!chatInput.trim()) return;

    const userText = chatInput.trim();
    const newMessages = [...messages, { role: "user", text: userText }];
    setMessages(newMessages);
    setChatInput("");
    setIsChatLoading(true);

    try {
      const res = await fetch("/api/style-advice", {
        method: "POST",
        headers: { "Content-Type": "application/json" },
        body: JSON.stringify({
          messages: newMessages.map((m) => ({ role: m.role, content: m.text })),
          context,
        }),
      });

      const data = await res.json().catch(() => null);

      if (!res.ok) {
        setMessages([...newMessages, { role: "ai", text: fallbackAdvisorReply(context, userText) }]);
        return;
      }

      const reply = data?.reply || data?.message || data?.content;
      setMessages([...newMessages, { role: "ai", text: reply || fallbackAdvisorReply(context, userText) }]);
    } catch {
      setMessages([...newMessages, { role: "ai", text: fallbackAdvisorReply(context, userText) }]);
    } finally {
      setIsChatLoading(false);
    }
  };

  const handleCheckoutClick = () => {
    if (!isAuthed) {
      navigate("/auth", { state: { from: "/checkout" } });
      return;
    }
    navigate("/checkout");
  };

  return (
    <div className="min-h-screen pt-24 pb-20 relative overflow-hidden bg-[#f3ede9] dark:bg-[#161212] text-[#1a1210] dark:text-zinc-50">
      <div className="fixed inset-0 z-0 pointer-events-none opacity-25">
        <SparklesCore
          id="fit-sparkles"
          background="transparent"
          minSize={0.35}
          maxSize={1.0}
          particleDensity={16}
          className="w-full h-full"
          particleColor="#B56576"
          speed={0.12}
        />
      </div>

      <Glow className="top-[10%] left-[6%] w-[520px] h-[520px]" />
      <Glow className="top-[60%] right-[8%] w-[640px] h-[640px]" />

      <div className="relative z-10 max-w-7xl mx-auto px-6">
        {/* Header */}
        <div className="flex flex-col md:flex-row md:items-center justify-between gap-6 mb-10">
          <button
            onClick={() => navigate("/measure")}
            className="inline-flex items-center gap-2 text-[#1a1210]/55 dark:text-white/50 hover:text-gold-600 dark:hover:text-gold-300 transition-colors group"
          >
            <ArrowLeft size={20} className="group-hover:-translate-x-1 transition-transform" />
            Back to Measurement Lab
          </button>

          <div className="text-center md:text-right">
            <p className="text-[10px] font-black uppercase tracking-[0.35em] text-gold-600/90">
              Virtual Tailoring Studio
            </p>
            <h1 className="mt-2 text-4xl md:text-5xl font-serif font-bold">
              Fit Lab<span className="text-gold-500">.</span>
            </h1>
            <p className="mt-2 text-sm text-[#1a1210]/60 dark:text-zinc-400">
              Live mannequin preview + AI styling advice (Groq Llama 3)
            </p>
          </div>
        </div>

        {!hasMeasurements ? (
          <div className="max-w-3xl mx-auto rounded-[36px] border border-black/10 dark:border-white/10 bg-white/60 dark:bg-white/5 backdrop-blur-xl p-8 sm:p-10 shadow-[0_24px_80px_rgba(0,0,0,0.12)]">
            <div className="flex items-start gap-4">
              <div className="h-12 w-12 rounded-2xl bg-gold-500/10 border border-gold-500/25 grid place-items-center">
                <Lock className="text-gold-700 dark:text-gold-300" size={18} />
              </div>
              <div className="flex-1">
                <div className="text-[10px] font-black uppercase tracking-[0.35em] text-gold-700 dark:text-gold-300">
                  Fit profile required
                </div>
                <h2 className="mt-3 text-2xl sm:text-3xl font-serif font-bold">
                  Generate measurements first
                </h2>
                <p className="mt-3 text-sm text-[#1a1210]/65 dark:text-zinc-400">
                  Fit Lab needs your Measurement Lab results to build the virtual mannequin and fit logic.
                </p>
                <button
                  onClick={() => navigate("/measure")}
                  className="mt-6 inline-flex items-center gap-2 rounded-2xl bg-gold-500 hover:bg-gold-600 text-white px-6 py-4
                             font-black uppercase tracking-[0.22em] text-[11px] transition-all shadow-lg shadow-gold-500/20"
                >
                  Go to Measurement Lab <ArrowRight size={16} />
                </button>
              </div>
            </div>
          </div>
        ) : (
          <div className="grid grid-cols-1 lg:grid-cols-12 gap-8">
            {/* LEFT */}
            <div className="lg:col-span-7">
              <div className="relative rounded-[40px] overflow-hidden border border-black/10 dark:border-white/10 bg-white/55 dark:bg-white/5 backdrop-blur-xl shadow-[0_24px_80px_rgba(0,0,0,0.12)]">
                <div className="p-6 sm:p-8 flex items-center justify-between gap-4">
                  <div>
                    <div className="inline-flex items-center gap-2 rounded-full px-3 py-2 bg-black/5 dark:bg-white/5 border border-black/10 dark:border-white/10">
                      <div className="w-2 h-2 rounded-full bg-emerald-500 animate-pulse" />
                      <span className="text-[10px] font-black uppercase tracking-[0.25em] text-[#1a1210]/70 dark:text-white/70">
                        Live preview
                      </span>
                    </div>
                    <h2 className="mt-4 text-2xl sm:text-3xl font-serif font-bold">
                      Virtual Mannequin
                    </h2>
                    <p className="mt-2 text-sm text-[#1a1210]/60 dark:text-zinc-400">
                      Built from your fit profile. Changes instantly with fit + fabric + color.
                    </p>
                  </div>

                  <div className="text-right">
                    <div className="text-[10px] font-black uppercase tracking-[0.35em] text-[#1a1210]/45 dark:text-white/35">
                      Garment
                    </div>
                    <div className="mt-2 inline-flex items-center gap-2 rounded-full px-4 py-2 bg-gold-500/10 border border-gold-500/25">
                      <Shirt size={14} className="text-gold-700 dark:text-gold-300" />
                      <span className="text-[11px] font-black uppercase tracking-widest text-gold-700 dark:text-gold-300">
                        {garmentType === "dress" ? "Dress" : "Coat"}
                      </span>
                    </div>
                  </div>
                </div>

                <div className="relative aspect-[4/5] px-4 pb-6 sm:px-6 sm:pb-8">
                  <div className="w-full h-full rounded-[32px] border border-black/10 dark:border-white/10 bg-black/[0.03] dark:bg-white/[0.04] overflow-hidden">
                    <VirtualMannequin
                      measurements={measurements}
                      garmentType={garmentType}
                      fitType={fitType}
                      garmentColor={garmentColor}
                      fabricStyle={fabricStyle}
                    />
                  </div>

                  <div className="mt-4 grid grid-cols-2 sm:grid-cols-4 gap-3">
                    {Object.entries(measurements).slice(0, 4).map(([k, v]) => (
                      <div
                        key={k}
                        className="rounded-2xl border border-black/10 dark:border-white/10 bg-white/55 dark:bg-white/5 px-4 py-3"
                      >
                        <div className="text-[10px] font-black uppercase tracking-widest text-[#1a1210]/55 dark:text-white/45">
                          {formatKey(k)}
                        </div>
                        <div className="mt-1 text-lg font-black text-gold-700 dark:text-gold-300">
                          {v}
                          <span className="ml-2 text-[10px] text-[#1a1210]/45 dark:text-white/35">
                            IN
                          </span>
                        </div>
                      </div>
                    ))}
                  </div>
                </div>
              </div>
            </div>

            {/* RIGHT */}
            <div className="lg:col-span-5 flex flex-col gap-6">
              {/* Controls */}
              <div className="rounded-[32px] border border-black/10 dark:border-white/10 bg-white/55 dark:bg-white/5 backdrop-blur-xl p-6 sm:p-7 shadow-[0_18px_60px_rgba(0,0,0,0.10)]">
                <h3 className="text-[#1a1210] dark:text-white font-black text-[11px] uppercase tracking-[0.25em] flex items-center gap-2">
                  <Scissors size={16} className="text-gold-600" />
                  Cut, Fabric & Color
                </h3>

                {/* Fit */}
                <div className="mt-5">
                  <div className="text-[10px] font-black uppercase tracking-widest text-[#1a1210]/55 dark:text-white/45">
                    Fit
                  </div>
                  <div className="mt-3 grid grid-cols-3 gap-3">
                    {["Slim", "Regular", "Relaxed"].map((fit) => (
                      <button
                        key={fit}
                        onClick={() => setFitType(fit)}
                        className={[
                          "py-3 rounded-2xl text-[11px] font-black uppercase tracking-widest border transition-all",
                          fitType === fit
                            ? "border-gold-500 bg-gold-500/10 text-gold-700 dark:text-gold-300"
                            : "border-black/10 dark:border-white/10 bg-white/40 dark:bg-white/5 text-[#1a1210]/60 dark:text-white/55 hover:bg-black/5 dark:hover:bg-white/10",
                        ].join(" ")}
                      >
                        {fit}
                      </button>
                    ))}
                  </div>
                </div>

                {/* Fabric */}
                <div className="mt-6">
                  <div className="text-[10px] font-black uppercase tracking-widest text-[#1a1210]/55 dark:text-white/45">
                    Fabric
                  </div>
                  <div className="mt-3 grid grid-cols-2 gap-3">
                    {["Wool", "Silk", "Linen", "Velvet"].map((f) => (
                      <button
                        key={f}
                        onClick={() => setFabricStyle(f)}
                        className={[
                          "py-3 rounded-2xl text-[11px] font-black uppercase tracking-widest border transition-all",
                          fabricStyle === f
                            ? "border-gold-500 bg-gold-500/10 text-gold-700 dark:text-gold-300"
                            : "border-black/10 dark:border-white/10 bg-white/40 dark:bg-white/5 text-[#1a1210]/60 dark:text-white/55 hover:bg-black/5 dark:hover:bg-white/10",
                        ].join(" ")}
                      >
                        {f}
                      </button>
                    ))}
                  </div>
                </div>

                {/* Color */}
                <div className="mt-6">
                  <div className="flex items-center justify-between gap-3">
                    <div className="text-[10px] font-black uppercase tracking-widest text-[#1a1210]/55 dark:text-white/45">
                      Garment color
                    </div>
                    <div className="inline-flex items-center gap-2 text-[10px] font-black uppercase tracking-widest text-gold-700 dark:text-gold-300">
                      <Palette size={14} />
                      {garmentColorName}
                    </div>
                  </div>

                  <div className="mt-3 grid grid-cols-4 gap-3">
                    {[
                      { c: "#0b1220", name: "Midnight Navy" },
                      { c: "#1f2937", name: "Charcoal" },
                      { c: "#111827", name: "Deep Black" },
                      { c: "#5b2a3a", name: "Burgundy" },
                      { c: "#2b3a2f", name: "Forest" },
                      { c: "#c8b09a", name: "Champagne" },
                      { c: "#c08497", name: "Rose Taupe" },
                      { c: "#b45309", name: "Amber" },
                    ].map((x) => (
                      <button
                        key={x.c}
                        onClick={() => setGarmentColor(x.c)}
                        title={x.name}
                        className={[
                          "h-11 rounded-2xl border transition-all",
                          garmentColor === x.c
                            ? "border-gold-500 ring-2 ring-gold-500/20"
                            : "border-black/10 dark:border-white/10 hover:scale-[1.02]",
                        ].join(" ")}
                        style={{ backgroundColor: x.c }}
                      />
                    ))}
                  </div>
                </div>

                {/* Tip */}
                <div className="mt-6 rounded-2xl border border-black/10 dark:border-white/10 bg-black/5 dark:bg-white/5 p-4">
                  <div className="flex items-start gap-3">
                    <div className="h-10 w-10 rounded-2xl bg-gold-500/10 border border-gold-500/25 grid place-items-center">
                      <Ruler size={18} className="text-gold-700 dark:text-gold-300" />
                    </div>
                    <div className="flex-1">
                      <div className="text-[10px] font-black uppercase tracking-[0.25em] text-[#1a1210]/60 dark:text-white/50">
                        Pro tip
                      </div>
                      <div className="mt-2 text-sm text-[#1a1210]/65 dark:text-zinc-400">
                        Try “Regular” for the most classic look. Use “Slim” for a sharp silhouette and “Relaxed” for comfort.
                      </div>
                    </div>
                  </div>
                </div>
              </div>

              {/* Chat */}
              <div className="flex-1 rounded-[32px] border border-black/10 dark:border-white/10 bg-white/55 dark:bg-white/5 backdrop-blur-xl overflow-hidden shadow-[0_18px_60px_rgba(0,0,0,0.10)] min-h-[420px] flex flex-col">
                <div className="p-5 border-b border-black/10 dark:border-white/10 bg-black/5 dark:bg-white/5 flex items-center justify-between">
                  <div className="flex items-center gap-3">
                    <div className="w-9 h-9 rounded-2xl bg-gold-500 flex items-center justify-center shadow-lg shadow-gold-500/20">
                      <Zap size={16} fill="black" />
                    </div>
                    <div>
                      <div className="text-[11px] font-black uppercase tracking-[0.25em] text-[#1a1210] dark:text-white">
                        AI Style Advisor
                      </div>
                      <div className="text-[10px] text-[#1a1210]/55 dark:text-white/45 font-black uppercase tracking-widest">
                        Powered by Groq (Llama 3)
                      </div>
                    </div>
                  </div>

                  <div className="hidden sm:flex items-center gap-2 text-[10px] font-black uppercase tracking-widest text-[#1a1210]/50 dark:text-white/40">
                    <Check size={14} className="text-gold-600" />
                    Context loaded
                  </div>
                </div>

                <div className="flex-1 p-5 sm:p-6 overflow-y-auto space-y-4">
                  {messages.map((msg, idx) => (
                    <div key={idx} className={`flex ${msg.role === "user" ? "justify-end" : "justify-start"}`}>
                      <div
                        className={[
                          "max-w-[86%] p-4 rounded-2xl text-sm leading-relaxed border whitespace-pre-wrap",
                          msg.role === "user"
                            ? "bg-gold-500 text-black font-medium border-gold-500/30"
                            : "bg-white/50 dark:bg-white/5 text-[#1a1210]/80 dark:text-zinc-200 border-black/10 dark:border-white/10",
                        ].join(" ")}
                      >
                        {msg.text}
                      </div>
                    </div>
                  ))}

                  {isChatLoading && (
                    <div className="flex justify-start">
                      <div className="max-w-[86%] p-4 rounded-2xl text-sm leading-relaxed border bg-white/50 dark:bg-white/5 text-[#1a1210]/70 dark:text-zinc-200 border-black/10 dark:border-white/10 inline-flex items-center gap-3">
                        <Loader2 className="animate-spin" size={16} />
                        Thinking…
                      </div>
                    </div>
                  )}

                  <div ref={messagesEndRef} />
                </div>

                <form onSubmit={handleSendMessage} className="p-4 bg-black/5 dark:bg-white/5 border-t border-black/10 dark:border-white/10">
                  <div className="relative">
                    <input
                      type="text"
                      value={chatInput}
                      onChange={(e) => setChatInput(e.target.value)}
                      placeholder="Ask about styling, accessories, occasions…"
                      className="w-full bg-white/60 dark:bg-black/20 border border-black/10 dark:border-white/10 rounded-2xl py-3 pl-4 pr-12 text-sm
                                 focus:outline-none focus:border-gold-500 transition-all"
                    />
                    <button
                      type="submit"
                      disabled={isChatLoading}
                      className="absolute right-2 top-1/2 -translate-y-1/2 p-2 rounded-xl bg-gold-500 text-black hover:bg-gold-600 transition-colors disabled:opacity-60"
                      aria-label="Send"
                    >
                      <MessageSquare size={16} />
                    </button>
                  </div>

                  <div className="mt-3 text-[10px] font-black uppercase tracking-widest text-[#1a1210]/45 dark:text-white/35">
                    Context: {garmentType} • {fitType} • {fabricStyle} • {garmentColorName}
                  </div>
                </form>
              </div>

              {/* CTA (Protected) */}
              <button
                onClick={handleCheckoutClick}
                className="w-full rounded-[24px] bg-gold-500 hover:bg-gold-600 text-white py-5
                           font-black uppercase tracking-[0.2em] text-[11px] flex items-center justify-center gap-3
                           shadow-[0_20px_40px_-10px_rgba(212,175,55,0.28)] transition-all"
              >
                <ShoppingBag size={20} />
                Proceed to Checkout
              </button>

              {!isAuthed && (
                <div className="text-center text-[11px] font-black uppercase tracking-[0.25em] text-[#1a1210]/45 dark:text-white/35">
                  Login required to checkout
                </div>
              )}
            </div>
          </div>
        )}
      </div>
    </div>
  );
}