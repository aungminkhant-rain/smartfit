import React, { useState, useEffect, useRef } from "react";
import { motion, AnimatePresence } from "framer-motion";
import { SparklesCore } from "../components/ui/SparklesCore";
import {
  Camera,
  Zap,
  Check,
  Loader2,
  Shield,
  Ruler,
  ArrowRight,
  Lock,
} from "lucide-react";
import { useNavigate, useLocation } from "react-router-dom";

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

/* UI-only step pill */
function StepPill({ active, done, label }) {
  return (
    <div
      className={[
        "flex items-center gap-2 rounded-full px-4 py-2 border text-[10px] font-black uppercase tracking-[0.25em]",
        done
          ? "bg-gold-500/10 border-gold-500/25 text-gold-700 dark:text-gold-300"
          : active
          ? "bg-white/60 dark:bg-white/5 border-black/10 dark:border-white/10 text-[#1a1210] dark:text-white"
          : "bg-white/40 dark:bg-white/5 border-black/10 dark:border-white/10 text-[#1a1210]/45 dark:text-white/35",
      ].join(" ")}
    >
      <span
        className={[
          "inline-flex h-5 w-5 items-center justify-center rounded-full text-[10px] font-black",
          done
            ? "bg-gold-500 text-white"
            : active
            ? "bg-black/10 dark:bg-white/10 text-[#1a1210] dark:text-white"
            : "bg-black/5 dark:bg-white/5 text-[#1a1210]/60 dark:text-white/50",
        ].join(" ")}
      >
        {done ? "✓" : ""}
      </span>
      <span>{label}</span>
    </div>
  );
}

export default function MeasurementLab() {
  const navigate = useNavigate();
  const location = useLocation();
  const videoRef = useRef(null);

  const [step, setStep] = useState(1);
  const [stream, setStream] = useState(null);
  const [isLoading, setIsLoading] = useState(false);

  // Only allow scanner if user came with clothingType from Design Studio
  const cameFromDesignStudio = Boolean(location.state?.clothingType);

  // UI label fallback
  const garmentTypeLabel = location.state?.clothingType || "design not selected";

  const [formData, setFormData] = useState({
    heightFeet: "",
    heightInches: "",
    weight: "",
    bodyType: "Athletic",
  });

  const [aiResults, setAiResults] = useState(null);

  const startCamera = async () => {
    if (!cameFromDesignStudio) return;

    if (!formData.heightFeet || !formData.weight) {
      alert("Please enter your height (ft) and weight (lbs) first.");
      return;
    }
    try {
      const mediaStream = await navigator.mediaDevices.getUserMedia({
        video: { facingMode: "user" },
      });
      setStream(mediaStream);
      if (videoRef.current) videoRef.current.srcObject = mediaStream;
      setStep(2);
    } catch (err) {
      alert("Camera access error.");
      console.error(err);
    }
  };

  const stopCamera = () => {
    if (stream) {
      stream.getTracks().forEach((t) => t.stop());
      setStream(null);
    }
  };

  const handleCaptureAndScan = async () => {
    setIsLoading(true);

    try {
      const response = await fetch("/api/measure", {
        method: "POST",
        headers: { "Content-Type": "application/json" },
        body: JSON.stringify({
          heightFt: formData.heightFeet,
          heightIn: formData.heightInches || 0,
          weightLbs: formData.weight,
          bodyType: formData.bodyType,
          clothingType: location.state?.clothingType,
        }),
      });

      const result = await response.json();

      if (!response.ok) {
        const msg = result?.error || `Server error (${response.status})`;
        alert("AI Error: " + msg);
        return;
      }

      if (result.success) {
        setAiResults(result.data);

        // ✅ OPTION A: sessionStorage instead of localStorage
        sessionStorage.setItem(
          "smartfit_measurements",
          JSON.stringify(result.data)
        );

        sessionStorage.setItem(
          "smartfit_design",
          JSON.stringify({ clothingType: location.state?.clothingType })
        );

        stopCamera();
        setStep(3);
      } else {
        alert("AI Error: " + (result.error || "Unknown error"));
      }
    } catch (error) {
      alert(
        "Cannot connect to the backend.\n\n" +
          "✅ 1) Make sure the server is running (port 5001)\n" +
          "✅ 2) Run the frontend with Vite dev server (proxy required)\n" +
          "✅ 3) If deployed, don't use localhost\n\n" +
          "Details: " +
          (error?.message || "Network error")
      );
    } finally {
      setIsLoading(false);
    }
  };

  useEffect(() => {
    return () => stopCamera();
    // eslint-disable-next-line react-hooks/exhaustive-deps
  }, [stream]);

  const step1Done = step > 1;
  const step2Done = step > 2;

  const goToFitLab = () => {
    if (!aiResults) return;

    navigate("/fit-lab", {
      state: {
        measurements: aiResults,
        clothingType: location.state?.clothingType || "coat",
      },
    });
  };

  const clearSessionData = () => {
    sessionStorage.removeItem("smartfit_measurements");
    sessionStorage.removeItem("smartfit_design");
  };

  return (
    <div className="min-h-screen pt-24 pb-24 relative overflow-hidden bg-[#f3ede9] dark:bg-[#161212] text-[#1a1210] dark:text-zinc-50">
      <div className="fixed inset-0 z-0 pointer-events-none opacity-25">
        <SparklesCore
          id="measure-sparkles"
          background="transparent"
          minSize={0.4}
          maxSize={1}
          particleDensity={18}
          className="w-full h-full"
          particleColor="#B56576"
          speed={0.12}
        />
      </div>
      <Glow className="top-[10%] left-[6%] w-[520px] h-[520px]" />
      <Glow className="top-[60%] right-[8%] w-[640px] h-[640px]" />

      <div className="relative z-10 max-w-6xl mx-auto px-6">
        <div className="text-center mb-10">
          <p className="text-[10px] font-black uppercase tracking-[0.35em] text-gold-600/90">
            Measurement Lab
          </p>
          <h1 className="mt-4 text-4xl md:text-6xl font-serif font-bold">
            Fit Profile<span className="text-gold-500">.</span>
          </h1>
          <p className="mt-4 text-sm md:text-base text-[#1a1210]/65 dark:text-zinc-400 max-w-2xl mx-auto">
            Start by choosing a piece in Design Studio, then we’ll generate a
            tailoring profile for your{" "}
            <span className="font-black text-gold-600 uppercase tracking-widest text-[11px] ml-1">
              {garmentTypeLabel}
            </span>
            .
          </p>
        </div>

        <div className="flex flex-col sm:flex-row items-start sm:items-center justify-center gap-3 mb-8">
          <StepPill active={step === 1} done={step1Done} label="Intake" />
          <StepPill active={step === 2} done={step2Done} label="Scan" />
          <StepPill active={step === 3} done={false} label="Results" />
        </div>

        <AnimatePresence mode="wait">
          {step === 1 && (
            <motion.div
              key="step1"
              initial={{ opacity: 0, y: 18 }}
              animate={{ opacity: 1, y: 0 }}
              exit={{ opacity: 0, y: 12 }}
              transition={{ duration: 0.6, ease: [0.16, 1, 0.3, 1] }}
              className="max-w-3xl mx-auto rounded-[36px] border border-black/10 dark:border-white/10 bg-white/60 dark:bg-white/5 backdrop-blur-xl shadow-[0_24px_80px_rgba(0,0,0,0.12)] overflow-hidden"
            >
              <div className="p-7 sm:p-9">
                {!cameFromDesignStudio && (
                  <div className="mb-6 rounded-3xl border border-gold-500/25 bg-gold-500/10 p-5">
                    <div className="flex items-start gap-3">
                      <div className="h-10 w-10 rounded-2xl bg-white/60 dark:bg-white/10 border border-black/10 dark:border-white/10 grid place-items-center">
                        <Lock
                          size={18}
                          className="text-gold-700 dark:text-gold-300"
                        />
                      </div>
                      <div className="flex-1">
                        <div className="text-[10px] font-black uppercase tracking-[0.35em] text-gold-700 dark:text-gold-300">
                          Scanner locked
                        </div>
                        <p className="mt-2 text-sm text-[#1a1210]/70 dark:text-zinc-300">
                          To use the AI Scanner, please choose a design first in{" "}
                          <span className="font-black">Design Studio</span>.
                        </p>

                        <button
                          onClick={() => navigate("/design")}
                          className="mt-4 inline-flex items-center justify-center gap-2 rounded-2xl bg-gold-500 hover:bg-gold-600 text-white px-6 py-3 font-black uppercase tracking-[0.22em] text-[11px] transition-all shadow-lg shadow-gold-500/20"
                        >
                          Choose a design <ArrowRight size={16} />
                        </button>
                      </div>
                    </div>
                  </div>
                )}

                <div className="flex flex-col sm:flex-row sm:items-center sm:justify-between gap-4">
                  <div>
                    <div className="inline-flex items-center gap-2 rounded-full px-3 py-2 bg-black/5 dark:bg-white/5 border border-black/10 dark:border-white/10">
                      <Shield size={14} className="text-gold-600" />
                      <span className="text-[10px] font-black uppercase tracking-[0.25em] text-[#1a1210]/70 dark:text-white/70">
                        Privacy-first scan
                      </span>
                    </div>
                    <h2 className="mt-4 text-2xl sm:text-3xl font-serif font-bold">
                      Boutique Fit Intake
                    </h2>
                    <p className="mt-2 text-sm text-[#1a1210]/65 dark:text-zinc-400">
                      Enter height and weight to calibrate the scan.
                    </p>
                  </div>

                  <div className="sm:text-right">
                    <div className="text-[10px] font-black uppercase tracking-[0.35em] text-[#1a1210]/45 dark:text-white/35">
                      Target piece
                    </div>
                    <div className="mt-2 inline-flex items-center gap-2 rounded-full px-4 py-2 bg-gold-500/10 border border-gold-500/25">
                      <Ruler size={14} className="text-gold-700 dark:text-gold-300" />
                      <span className="text-[11px] font-black uppercase tracking-widest text-gold-700 dark:text-gold-300">
                        {garmentTypeLabel}
                      </span>
                    </div>
                  </div>
                </div>

                <div className="mt-8 grid grid-cols-1 sm:grid-cols-2 gap-4">
                  <div className="rounded-3xl border border-black/10 dark:border-white/10 bg-white/55 dark:bg-white/5 p-4">
                    <div className="text-[10px] font-black uppercase tracking-[0.25em] text-[#1a1210]/55 dark:text-white/45">
                      Height
                    </div>
                    <div className="mt-3 grid grid-cols-2 gap-3">
                      <input
                        type="number"
                        value={formData.heightFeet}
                        placeholder="Ft"
                        className="w-full bg-transparent outline-none rounded-2xl border border-black/10 dark:border-white/10 px-4 py-3 text-sm focus:border-gold-500"
                        onChange={(e) =>
                          setFormData({ ...formData, heightFeet: e.target.value })
                        }
                      />
                      <input
                        type="number"
                        value={formData.heightInches}
                        placeholder="In"
                        className="w-full bg-transparent outline-none rounded-2xl border border-black/10 dark:border-white/10 px-4 py-3 text-sm focus:border-gold-500"
                        onChange={(e) =>
                          setFormData({
                            ...formData,
                            heightInches: e.target.value,
                          })
                        }
                      />
                    </div>
                  </div>

                  <div className="rounded-3xl border border-black/10 dark:border-white/10 bg-white/55 dark:bg-white/5 p-4">
                    <div className="text-[10px] font-black uppercase tracking-[0.25em] text-[#1a1210]/55 dark:text-white/45">
                      Weight
                    </div>
                    <div className="mt-3">
                      <input
                        type="number"
                        value={formData.weight}
                        placeholder="lbs"
                        className="w-full bg-transparent outline-none rounded-2xl border border-black/10 dark:border-white/10 px-4 py-3 text-sm focus:border-gold-500"
                        onChange={(e) =>
                          setFormData({ ...formData, weight: e.target.value })
                        }
                      />
                    </div>
                  </div>
                </div>

                <div className="mt-6 flex flex-col sm:flex-row gap-3">
                  <button
                    onClick={startCamera}
                    disabled={!cameFromDesignStudio}
                    className={[
                      "flex-1 rounded-2xl py-4 font-black uppercase tracking-[0.2em] text-[11px] transition-all inline-flex items-center justify-center gap-2",
                      cameFromDesignStudio
                        ? "bg-gold-500 hover:bg-gold-600 text-white shadow-lg shadow-gold-500/20"
                        : "bg-black/10 dark:bg-white/10 text-[#1a1210]/40 dark:text-white/35 cursor-not-allowed",
                    ].join(" ")}
                    title={
                      cameFromDesignStudio ? "Start scanner" : "Please choose a design first"
                    }
                  >
                    <Camera size={18} /> Access AI Scanner
                    <ArrowRight size={16} className="opacity-90" />
                  </button>

                  <div className="flex-1 rounded-2xl border border-black/10 dark:border-white/10 bg-black/5 dark:bg-white/5 p-4">
                    <div className="text-[10px] font-black uppercase tracking-[0.25em] text-[#1a1210]/60 dark:text-white/50">
                      Tip
                    </div>
                    <div className="mt-2 text-sm text-[#1a1210]/65 dark:text-zinc-400">
                      Stand in bright light and keep your shoulders visible for best results.
                    </div>
                  </div>
                </div>
              </div>
            </motion.div>
          )}

          {step === 2 && (
            <motion.div
              key="step2"
              initial={{ opacity: 0, y: 18 }}
              animate={{ opacity: 1, y: 0 }}
              exit={{ opacity: 0, y: 12 }}
              transition={{ duration: 0.6, ease: [0.16, 1, 0.3, 1] }}
              className="max-w-5xl mx-auto"
            >
              <div className="grid grid-cols-1 lg:grid-cols-2 gap-8 items-start">
                <div className="flex flex-col items-center">
                  <div className="relative w-[18rem] sm:w-[20rem] h-[26rem] sm:h-[30rem] bg-black rounded-[44px] border border-black/20 dark:border-white/10 overflow-hidden shadow-[0_30px_100px_rgba(0,0,0,0.5)]">
                    <video
                      ref={videoRef}
                      autoPlay
                      playsInline
                      className="w-full h-full object-cover grayscale-[0.35] opacity-90"
                    />

                    <motion.div
                      animate={{ top: ["14%", "86%", "14%"] }}
                      transition={{ duration: 3.2, repeat: Infinity }}
                      className="absolute left-6 right-6 h-[2px] bg-gold-500 shadow-[0_0_18px_rgba(181,101,118,0.7)]"
                    />

                    <button
                      onClick={handleCaptureAndScan}
                      disabled={isLoading}
                      className="absolute bottom-7 left-1/2 -translate-x-1/2 p-5 rounded-full bg-white/90 shadow-2xl active:scale-90 transition-transform"
                      aria-label="Capture and scan"
                    >
                      {isLoading ? (
                        <Loader2 className="animate-spin text-black" size={24} />
                      ) : (
                        <Zap fill="black" size={24} />
                      )}
                    </button>
                  </div>

                  <p className="mt-7 text-gold-600 font-black text-[10px] uppercase tracking-[0.35em] text-center">
                    {isLoading ? "Mapping silhouette..." : "Align body for scanning"}
                  </p>
                </div>

                <div className="rounded-[36px] border border-black/10 dark:border-white/10 bg-white/60 dark:bg-white/5 backdrop-blur-xl shadow-[0_24px_80px_rgba(0,0,0,0.12)] p-7 sm:p-9">
                  <div className="text-[10px] font-black uppercase tracking-[0.35em] text-gold-600">
                    Scan guide
                  </div>
                  <h3 className="mt-4 text-2xl sm:text-3xl font-serif font-bold">
                    Quick alignment
                  </h3>
                  <p className="mt-3 text-sm text-[#1a1210]/65 dark:text-zinc-400">
                    Keep your full torso visible. Stand straight. Avoid heavy shadows.
                  </p>

                  <div className="mt-6 space-y-3">
                    {[
                      "Keep shoulders within the frame corners.",
                      "Stand 1–2 meters from the camera.",
                      "Hold still for 2–3 seconds before tapping scan.",
                    ].map((t) => (
                      <div
                        key={t}
                        className="flex items-start gap-3 rounded-2xl border border-black/10 dark:border-white/10 bg-black/5 dark:bg-white/5 p-4"
                      >
                        <div className="mt-[2px] h-6 w-6 rounded-full bg-gold-500/15 border border-gold-500/25 grid place-items-center">
                          <span className="h-2 w-2 rounded-full bg-gold-500" />
                        </div>
                        <div className="text-sm text-[#1a1210]/70 dark:text-zinc-300">
                          {t}
                        </div>
                      </div>
                    ))}
                  </div>

                  <button
                    onClick={() => {
                      stopCamera();
                      setStep(1);
                    }}
                    className="mt-8 w-full rounded-2xl border border-black/10 dark:border-white/10 bg-white/50 dark:bg-white/5 py-4 text-[11px] font-black uppercase tracking-[0.22em] hover:bg-black/5 dark:hover:bg-white/10 transition-all"
                  >
                    Back to intake
                  </button>
                </div>
              </div>
            </motion.div>
          )}

          {step === 3 && aiResults && (
            <motion.div
              key="step3"
              initial={{ opacity: 0, y: 18 }}
              animate={{ opacity: 1, y: 0 }}
              exit={{ opacity: 0, y: 12 }}
              transition={{ duration: 0.6, ease: [0.16, 1, 0.3, 1] }}
              className="max-w-4xl mx-auto rounded-[40px] border border-black/10 dark:border-white/10 bg-white/60 dark:bg-white/5 backdrop-blur-xl shadow-[0_28px_100px_rgba(0,0,0,0.14)] overflow-hidden"
            >
              <div className="p-7 sm:p-10">
                <div className="flex items-center gap-2 text-gold-600 mb-6 font-black text-[10px] uppercase tracking-[0.25em]">
                  <Check size={16} /> Tailoring Profile
                </div>

                <h3 className="text-3xl sm:text-4xl font-serif font-bold">
                  AI Analysis Results
                </h3>
                <p className="mt-3 text-sm text-[#1a1210]/65 dark:text-zinc-400">
                  These are your estimated measurements in inches (IN). You can refine them in Fit Lab.
                </p>

                <div className="mt-8 grid grid-cols-1 sm:grid-cols-2 gap-4">
                  {Object.entries(aiResults).map(([key, value]) => (
                    <div
                      key={key}
                      className="rounded-3xl border border-black/10 dark:border-white/10 bg-white/55 dark:bg-white/5 p-5 flex items-center justify-between"
                    >
                      <div className="text-[10px] font-black uppercase tracking-widest text-[#1a1210]/55 dark:text-white/45">
                        {key.replaceAll("_", " ")}
                      </div>
                      <div className="text-xl font-black text-gold-700 dark:text-gold-300">
                        {value}
                        <span className="ml-2 text-[10px] text-[#1a1210]/45 dark:text-white/35">
                          IN
                        </span>
                      </div>
                    </div>
                  ))}
                </div>

                <button
                  onClick={goToFitLab}
                  className="mt-10 w-full rounded-2xl bg-gold-500 hover:bg-gold-600 text-white py-5 font-black uppercase tracking-[0.2em] text-[11px] transition-all shadow-lg shadow-gold-500/20"
                >
                  Proceed to Final Fitting
                </button>

                <button
                  onClick={() => {
                    setAiResults(null);
                    setStep(1);
                    clearSessionData(); // ✅ clear session
                  }}
                  className="mt-3 w-full rounded-2xl border border-black/10 dark:border-white/10 bg-white/50 dark:bg-white/5 py-4 text-[11px] font-black uppercase tracking-[0.22em] hover:bg-black/5 dark:hover:bg-white/10 transition-all"
                >
                  Start over
                </button>
              </div>
            </motion.div>
          )}
        </AnimatePresence>
      </div>
    </div>
  );
}