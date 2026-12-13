import React from "react";
import { motion } from "framer-motion";
import { Link } from "react-router-dom";

import Hero3D from "../components/Hero3D";
import { SparklesCore } from "../components/ui/SparklesCore";
import { ShowcaseSection } from "../components/ui/ShowcaseSection";
import { FeaturesSection } from "../components/FeaturesSection";

/* swipe-up wrapper */
function Reveal({ children, className = "" }) {
  return (
    <motion.section
      initial={{ opacity: 0, y: 60 }}
      whileInView={{ opacity: 1, y: 0 }}
      viewport={{ once: true, margin: "-120px" }}
      transition={{ duration: 0.9, ease: [0.16, 1, 0.3, 1] }}
      className={className}
    >
      {children}
    </motion.section>
  );
}

/* soft luxury glow */
function Glow({ className }) {
  return (
    <div
      className={`pointer-events-none absolute rounded-full blur-[140px] opacity-35 dark:opacity-25 ${className}`}
      style={{
        background:
          "radial-gradient(circle at center, rgba(181,101,118,0.45), transparent 65%)",
      }}
    />
  );
}

export default function HomePage() {
  return (
    <div className="w-full overflow-x-hidden relative bg-light-50 dark:bg-dark-950 text-[#1a1210] dark:text-zinc-50">
      {/* Sparkles */}
      <div className="fixed inset-0 w-full h-full z-0 pointer-events-none opacity-40 dark:opacity-55">
        <SparklesCore
          id="tsparticlesfullpage"
          background="transparent"
          minSize={0.35}
          maxSize={1.0}
          particleDensity={45}
          className="w-full h-full"
          particleColor="#B56576"
          speed={0.35}
        />
      </div>

      {/* ======================================================
          SECTION 1 — UNCHANGED (YOUR APPROVED VERSION)
         ====================================================== */}
      <section className="relative z-10 min-h-[100dvh] flex items-center">
        <div className="absolute inset-0 -z-10">
          <img
            src="/public/home-background.jpg"
            alt="Made-to-measure tailoring"
            className="w-full h-full object-cover"
          />

          <div className="absolute inset-0 bg-black/45" />
          <div className="absolute inset-0 bg-gradient-to-r from-black/75 via-black/45 to-transparent" />
          <div className="absolute inset-0 bg-gradient-to-t from-black/50 via-transparent to-black/20" />
        </div>

        <div className="w-full">
          <div className="max-w-7xl mx-auto px-6 pt-28 pb-16 md:pt-32 md:pb-24">
            <div className="max-w-2xl">
              <motion.p
                initial={{ opacity: 0, y: 12, filter: "blur(6px)" }}
                animate={{ opacity: 1, y: 0, filter: "blur(0px)" }}
                transition={{ duration: 0.9 }}
                className="text-white/80 font-serif italic text-xl md:text-2xl"
              >
                The Difference of Made-to-Measure
              </motion.p>

              <motion.h1
                initial={{ opacity: 0, y: 18, filter: "blur(10px)" }}
                animate={{ opacity: 1, y: 0, filter: "blur(0px)" }}
                transition={{ delay: 0.15, duration: 1.0 }}
                className="mt-4 text-white font-black uppercase tracking-tight leading-[1.05]
                           text-3xl sm:text-4xl md:text-5xl"
              >
                Why made-to-measure?
              </motion.h1>

              <motion.p
                initial={{ opacity: 0, y: 14 }}
                animate={{ opacity: 1, y: 0 }}
                transition={{ delay: 0.35 }}
                className="mt-5 text-white/80 text-sm sm:text-base leading-relaxed max-w-xl"
              >
                Because the best compliments come from wearing something made for you.
                Tailored comfort. Effortless style. Lasting quality.
              </motion.p>

              <motion.h2
                initial={{ opacity: 0, y: 14 }}
                animate={{ opacity: 1, y: 0 }}
                transition={{ delay: 0.55 }}
                className="mt-10 text-white font-black uppercase tracking-wider text-sm"
              >
                Our remake guarantee
              </motion.h2>

              <motion.p
                initial={{ opacity: 0, y: 14 }}
                animate={{ opacity: 1, y: 0 }}
                transition={{ delay: 0.7 }}
                className="mt-3 text-white/75 text-sm sm:text-base leading-relaxed max-w-xl"
              >
                Our promise: a flawless fit. If the first piece isn’t perfect, we’ll craft a new one at no cost.
              </motion.p>

              <div className="mt-10 flex flex-col sm:flex-row gap-3">
                <Link
                  to="/design"
                  className="rounded-2xl px-7 py-4 bg-gold-500 hover:bg-gold-600
                             text-white font-black uppercase tracking-[0.2em] text-[11px]"
                >
                  Start designing
                </Link>

                <Link
                  to="/measure"
                  className="rounded-2xl px-7 py-4 bg-white/10 hover:bg-white/15
                             text-white border border-white/20
                             font-black uppercase tracking-[0.2em] text-[11px]"
                >
                  Try measurement lab
                </Link>
              </div>
            </div>
          </div>
        </div>

        {/* fade bridge (kept subtle, does not alter section 1 content) */}
        <div className="absolute bottom-0 left-0 right-0 h-40 bg-gradient-to-b from-transparent to-[#f3ede9] dark:to-[#161212]" />
      </section>

      {/* ======================================================
          SECTIONS 2–4 — FIXED SPACING + SWIPE FLOW
         ====================================================== */}
      <div className="relative bg-[#f3ede9] dark:bg-[#161212] overflow-hidden">
        <Glow className="top-[12%] left-[6%] w-[420px] h-[420px]" />
        <Glow className="top-[48%] right-[8%] w-[520px] h-[520px]" />

        {/* SECTION 2 */}
        <Reveal className="min-h-[85vh] flex flex-col md:flex-row items-center">
          <div className="w-full md:w-1/2 px-6 md:px-20 py-20">
            <span className="text-gold-600 font-black tracking-[0.25em] uppercase text-[10px]">
              AI-Powered Tailoring
            </span>

            <h2 className="mt-4 text-4xl md:text-6xl font-serif font-bold">
              The Future of <span className="text-gold-600">Bespoke Fashion</span>
            </h2>

            <p className="mt-6 max-w-lg text-[#1a1210]/70 dark:text-zinc-400">
              Precision, warmth, and craftsmanship — elevated with AI.
            </p>
          </div>

          <div className="w-full md:w-1/2 h-[45vh] md:h-[85vh]">
            <Hero3D />
          </div>
        </Reveal>

        {/* SECTION 3 */}
        <Reveal className="relative py-20 md:py-28">
          <Glow className="top-[-30%] right-[20%] w-[480px] h-[480px]" />
          <FeaturesSection />
        </Reveal>

        {/* SECTION 4 */}
        <Reveal className="min-h-[80vh] flex items-center justify-center py-24">
          <ShowcaseSection />
        </Reveal>
      </div>
    </div>
  );
}