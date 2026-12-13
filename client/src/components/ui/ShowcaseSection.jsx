import React, { useState, useEffect, useCallback } from "react";
import { ChevronLeft, ChevronRight } from "lucide-react";
import { cn } from "../../lib/utils";
import { motion } from "framer-motion";

const defaultImages = [
  { src: "/public/women/women1.jpg", alt: "Italian Silk" },
  { src: "/public/men/men1.jpg", alt: "Business Elite" },
  { src: "/public/women/women2.jpg", alt: "Tuxedo Night" },
  { src: "/public/men/men2.jpg", alt: "Bespoke" },
  { src: "/public/women/women3.jpg", alt: "Modern Fit" },
];

export const ShowcaseSection = ({
  title = "Our Masterpieces",
  subtitle = "Browse our latest collection of bespoke designs, crafted with atelier-level detail.",
  images = defaultImages,
  className,
}) => {
  const [currentIndex, setCurrentIndex] = useState(Math.floor(images.length / 2));

  const handleNext = useCallback(() => {
    setCurrentIndex((prev) => (prev + 1) % images.length);
  }, [images.length]);

  const handlePrev = () => {
    setCurrentIndex((prev) => (prev - 1 + images.length) % images.length);
  };

  useEffect(() => {
    const timer = setInterval(handleNext, 4200);
    return () => clearInterval(timer);
  }, [handleNext]);

  return (
    <div
      className={cn(
        "relative w-full flex flex-col items-center justify-center py-28 overflow-hidden",
        className
      )}
    >
      {/* 🌸 SOFT ROSE GLOWS (background-agnostic) */}
      <div className="absolute inset-0 z-0 pointer-events-none">
        <div
          className="absolute top-[10%] left-[-10%] w-[520px] h-[520px] rounded-full blur-[140px] opacity-35 dark:opacity-25"
          style={{
            background:
              "radial-gradient(circle at center, rgba(181,101,118,0.45), transparent 65%)",
          }}
        />
        <div
          className="absolute bottom-[5%] right-[-10%] w-[520px] h-[520px] rounded-full blur-[140px] opacity-30 dark:opacity-20"
          style={{
            background:
              "radial-gradient(circle at center, rgba(181,101,118,0.35), transparent 65%)",
          }}
        />
      </div>

      <div className="relative z-10 flex w-full flex-col items-center text-center space-y-12">
        {/* Header */}
        <div className="space-y-4 px-4 max-w-3xl">
          <motion.div
            initial={{ opacity: 0, y: 14 }}
            whileInView={{ opacity: 1, y: 0 }}
            viewport={{ once: true }}
            transition={{ duration: 0.85, ease: [0.16, 1, 0.3, 1] }}
          >
            <span className="text-gold-600 font-black tracking-[0.25em] uppercase text-[10px] block">
              Collection
            </span>

            <h2 className="text-4xl sm:text-5xl md:text-6xl font-serif font-bold tracking-tight">
              {title}
            </h2>

            <p className="max-w-2xl mx-auto text-[#1a1210]/65 dark:text-zinc-400 text-base md:text-lg">
              {subtitle}
            </p>
          </motion.div>
        </div>

        {/* Carousel */}
        <div className="relative w-full h-[400px] md:h-[520px] flex items-center justify-center overflow-hidden">
          <div className="relative w-full h-full flex items-center justify-center [perspective:1000px]">
            {images.map((image, index) => {
              const offset = index - currentIndex;
              const total = images.length;
              let pos = (offset + total) % total;
              if (pos > Math.floor(total / 2)) pos -= total;

              const isCenter = pos === 0;
              const isAdjacent = Math.abs(pos) === 1;

              return (
                <motion.div
                  key={index}
                  className="absolute w-52 h-80 md:w-72 md:h-[460px] flex items-center justify-center"
                  style={{
                    transform: `
                      translateX(${pos * 58}%)
                      scale(${isCenter ? 1 : isAdjacent ? 0.82 : 0.64})
                      rotateY(${pos * -14}deg)
                    `,
                    zIndex: isCenter ? 20 : isAdjacent ? 10 : 1,
                    opacity: isCenter ? 1 : isAdjacent ? 0.55 : 0.12,
                    filter: isCenter ? "blur(0px)" : "blur(2px)",
                    visibility: Math.abs(pos) > 2 ? "hidden" : "visible",
                    transition: "all 700ms cubic-bezier(0.25,0.8,0.25,1)",
                  }}
                >
                  <div
                    className="relative w-full h-full rounded-2xl overflow-hidden
                               border border-black/10 dark:border-white/10
                               bg-white dark:bg-black"
                    style={{
                      boxShadow: isCenter
                        ? "0 0 0 1px rgba(181,101,118,0.35), 0 30px 90px rgba(0,0,0,0.45)"
                        : "0 20px 60px rgba(0,0,0,0.35)",
                    }}
                  >
                    <img
                      src={image.src}
                      alt={image.alt}
                      className="object-cover w-full h-full"
                    />

                    <div className="absolute inset-0 bg-gradient-to-t from-black/70 via-transparent to-transparent">
                      <p
                        className={cn(
                          "absolute bottom-4 left-0 w-full text-center text-white font-serif tracking-widest text-sm transition-opacity duration-300",
                          isCenter ? "opacity-100" : "opacity-0 group-hover:opacity-100"
                        )}
                      >
                        {image.alt}
                      </p>
                    </div>
                  </div>
                </motion.div>
              );
            })}
          </div>

          {/* Controls */}
          <button
            className="absolute left-4 md:left-20 top-1/2 -translate-y-1/2 p-3 rounded-full
                       border border-black/20 dark:border-white/20
                       bg-white/60 dark:bg-black/40
                       hover:bg-gold-500 hover:text-white
                       transition-all z-30 backdrop-blur-sm"
            onClick={handlePrev}
          >
            <ChevronLeft className="h-6 w-6" />
          </button>

          <button
            className="absolute right-4 md:right-20 top-1/2 -translate-y-1/2 p-3 rounded-full
                       border border-black/20 dark:border-white/20
                       bg-white/60 dark:bg-black/40
                       hover:bg-gold-500 hover:text-white
                       transition-all z-30 backdrop-blur-sm"
            onClick={handleNext}
          >
            <ChevronRight className="h-6 w-6" />
          </button>
        </div>
      </div>
    </div>
  );
};