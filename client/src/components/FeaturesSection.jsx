import React from 'react';
import { motion } from 'framer-motion';
import { ScanFace, Shirt, Scissors, Truck, ShieldCheck, Ruler } from 'lucide-react';

const features = [
  {
    title: "Smart Measurement Options",
    description: "Choose between our instant AI Body Scanner or traditional manual input for the perfect fit.",
    icon: <ScanFace className="w-8 h-8 text-gold-500" />,
  },
  {
    title: "3D Customization",
    description: "Design every detail—from collars to cuffs—and view it in real-time 3D rendering.",
    icon: <Shirt className="w-8 h-8 text-gold-500" />,
  },
  {
    title: "Perfect Fit Guarantee",
    description: "Our AI algorithm ensures a precise fit. If it doesn't fit, we remake it for free.",
    icon: <Ruler className="w-8 h-8 text-gold-500" />,
  },
  {
    title: "Italian Craftsmanship",
    description: "Hand-stitched by master tailors using premium fabrics sourced directly from Italy.",
    icon: <Scissors className="w-8 h-8 text-gold-500" />,
  },
  {
    title: "Secure Payments",
    description: "Bank-grade encryption keeps your data and transactions safe.",
    icon: <ShieldCheck className="w-8 h-8 text-gold-500" />,
  },
  {
    title: "Global Delivery",
    description: "Your bespoke suit delivered to your doorstep, anywhere in the world within 2 weeks.",
    icon: <Truck className="w-8 h-8 text-gold-500" />,
  },
];

export const FeaturesSection = () => {
  return (
    <section className="relative w-full py-24 px-6 md:px-20 z-10 bg-transparent">
      {/* Header */}
      <div className="text-center mb-16">
        <motion.span
          initial={{ opacity: 0, y: 14 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true }}
          transition={{ duration: 0.8, ease: [0.16, 1, 0.3, 1] }}
          className="text-gold-500 font-bold tracking-[0.2em] uppercase text-xs md:text-sm"
        >
          Why Choose SmartFit?
        </motion.span>

        <motion.h2
          initial={{ opacity: 0, y: 14 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true }}
          transition={{ delay: 0.08, duration: 0.85, ease: [0.16, 1, 0.3, 1] }}
          className="mt-4 text-3xl md:text-5xl font-serif font-bold text-[#1a1210] dark:text-white"
        >
          Technology Meets{" "}
          <span className="text-transparent bg-clip-text bg-gradient-to-r from-gold-400 to-gold-600">
            Tradition
          </span>
        </motion.h2>
      </div>

      {/* Grid */}
      <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-6 max-w-7xl mx-auto">
        {features.map((feature, index) => (
          <motion.div
            key={index}
            initial={{ opacity: 0, y: 18 }}
            whileInView={{ opacity: 1, y: 0 }}
            viewport={{ once: true }}
            transition={{ delay: index * 0.06, duration: 0.75, ease: [0.16, 1, 0.3, 1] }}
            className="
              group relative p-8 rounded-2xl
              bg-zinc-900/40 backdrop-blur-sm
              border border-white/5
              hover:border-gold-500/30
              transition-all duration-300
              hover:bg-zinc-900/60
            "
          >
            {/* Gold edge glow on hover */}
            <div
              className="absolute inset-0 rounded-2xl opacity-0 group-hover:opacity-100 transition-opacity duration-300 pointer-events-none"
              style={{
                boxShadow:
                  "0 0 0 1px rgba(212,175,55,0.22), 0 0 50px rgba(212,175,55,0.06)",
              }}
            />

            <div className="relative z-10">
              <div className="
                mb-6 p-3 bg-black/40 w-fit rounded-lg
                border border-white/10
                group-hover:border-gold-500/45
                transition-colors
              ">
                {feature.icon}
              </div>

              <h3 className="text-xl font-bold text-white mb-3 group-hover:text-gold-400 transition-colors">
                {feature.title}
              </h3>

              <p className="text-zinc-300/75 text-sm leading-relaxed group-hover:text-zinc-200 transition-colors">
                {feature.description}
              </p>
            </div>
          </motion.div>
        ))}
      </div>
    </section>
  );
};