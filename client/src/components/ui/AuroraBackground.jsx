"use client";
import React from "react";
import { cn } from "../../lib/utils";

/**
 * AuroraBackground (SmartFit theme)
 * - Keeps the original Aurora library structure
 * - Uses SmartFit palette: warm boutique + gold/rose aurora
 * - Works in JSX (no TS types)
 */
export const AuroraBackground = ({
  className,
  children,
  showRadialGradient = true,
  ...props
}) => {
  return (
    <main>
      <div
        className={cn(
          "relative flex flex-col min-h-screen items-center justify-center bg-[#f3ede9] dark:bg-[#161212] text-[#1a1210] dark:text-zinc-50 overflow-hidden",
          className
        )}
        {...props}
      >
        <div className="absolute inset-0 overflow-hidden pointer-events-none">
          <div
            className={cn(
              `
              /* Brand palette vars */
              [--white:rgba(255,255,255,0.72)]
              [--black:rgba(0,0,0,0.55)]
              [--transparent:transparent]

              /* SmartFit aurora colors (gold + rose) */
              [--gold-1:rgba(212,175,55,0.55)]
              [--gold-2:rgba(244,196,48,0.45)]
              [--rose-1:rgba(181,101,118,0.40)]
              [--gold-3:rgba(138,110,15,0.45)]
              [--gold-4:rgba(212,175,55,0.50)]

              /* Library gradients (same technique, different colors) */
              [--white-gradient:repeating-linear-gradient(100deg,var(--white)_0%,var(--white)_7%,var(--transparent)_10%,var(--transparent)_12%,var(--white)_16%)]
              [--dark-gradient:repeating-linear-gradient(100deg,var(--black)_0%,var(--black)_7%,var(--transparent)_10%,var(--transparent)_12%,var(--black)_16%)]
              [--aurora:repeating-linear-gradient(100deg,var(--gold-1)_10%,var(--gold-2)_15%,var(--rose-1)_20%,var(--gold-3)_25%,var(--gold-4)_30%)]

              [background-image:var(--white-gradient),var(--aurora)]
              dark:[background-image:var(--dark-gradient),var(--aurora)]
              [background-size:300%,_200%]
              [background-position:50%_50%,50%_50%]

              /* Softer than the original so it matches your other pages */
              blur-[14px]
              opacity-35
              dark:opacity-25

              /* Keep the nice aurora motion + blend */
              after:content-[""]
              after:absolute
              after:inset-0
              after:[background-image:var(--white-gradient),var(--aurora)]
              after:dark:[background-image:var(--dark-gradient),var(--aurora)]
              after:[background-size:200%,_100%]
              after:animate-aurora
              after:[background-attachment:fixed]
              after:mix-blend-difference

              /* DO NOT invert (your other pages don't invert) */
              dark:invert-0

              absolute -inset-[10px]
              will-change-transform
              `,
              showRadialGradient &&
                "[mask-image:radial-gradient(ellipse_at_100%_0%,black_10%,transparent_70%)]"
            )}
          />

          {/* Extra boutique glows to match FitLab / MeasurementLab vibe */}
          <div
            className="absolute -top-24 -left-24 h-[520px] w-[520px] rounded-full blur-[140px] opacity-30 dark:opacity-20"
            style={{
              background:
                "radial-gradient(circle at center, rgba(181,101,118,0.45), transparent 65%)",
            }}
          />
          <div
            className="absolute -bottom-28 -right-24 h-[640px] w-[640px] rounded-full blur-[160px] opacity-25 dark:opacity-15"
            style={{
              background:
                "radial-gradient(circle at center, rgba(212,175,55,0.28), transparent 62%)",
            }}
          />
        </div>

        {/* Content sits above background */}
        <div className="relative z-10 w-full flex items-center justify-center">
          {children}
        </div>
      </div>
    </main>
  );
};