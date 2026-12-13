"use client";
import React, { useId, useEffect, useState } from "react";
import Particles, { initParticlesEngine } from "@tsparticles/react";
import { loadSlim } from "@tsparticles/slim";
import { cn } from "../../lib/utils";
import { motion, useAnimation } from "framer-motion";

export const SparklesCore = (props) => {
  const {
    id,
    className,
    background,
    minSize,
    maxSize,
    speed,
    particleColor,
    particleDensity,
  } = props;

  const [init, setInit] = useState(false);
  const [density, setDensity] = useState(particleDensity || 90);

  useEffect(() => {
    initParticlesEngine(async (engine) => {
      await loadSlim(engine);
    }).then(() => setInit(true));
  }, []);

  // Responsive density (keeps mobile smooth)
  useEffect(() => {
    const update = () => {
      const w = window.innerWidth;
      if (w < 640) setDensity(Math.min(particleDensity || 90, 55));
      else if (w < 1024) setDensity(Math.min(particleDensity || 90, 75));
      else setDensity(particleDensity || 90);
    };
    update();
    window.addEventListener("resize", update);
    return () => window.removeEventListener("resize", update);
  }, [particleDensity]);

  const controls = useAnimation();
  const particlesLoaded = async (container) => {
    if (container) {
      controls.start({ opacity: 1, transition: { duration: 1 } });
    }
  };

  const generatedId = useId();

  return (
    <motion.div animate={controls} className={cn("opacity-0", className)}>
      {init && (
        <Particles
          id={id || generatedId}
          className={cn("h-full w-full")}
          particlesLoaded={particlesLoaded}
          options={{
            background: { color: { value: background || "transparent" } },
            fullScreen: { enable: false, zIndex: 1 },
            fpsLimit: 90,
            interactivity: {
              events: {
                onClick: { enable: false }, // luxury: keep calm
                onHover: { enable: false },
                resize: true,
              },
            },
            particles: {
              color: { value: particleColor || "#D4AF37" },
              number: {
                density: { enable: true, width: 500, height: 500 },
                value: density,
              },
              move: {
                enable: true,
                speed: { min: 0.05, max: 0.35 },
                direction: "none",
                outModes: { default: "out" },
              },
              opacity: {
                value: { min: 0.05, max: 0.5 },
                animation: {
                  enable: true,
                  speed: speed || 1.8,
                  sync: false,
                },
              },
              shape: { type: "circle" },
              size: { value: { min: minSize || 0.6, max: maxSize || 1.4 } },
            },
            detectRetina: true,
          }}
        />
      )}
    </motion.div>
  );
};