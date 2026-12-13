import React from "react";
import { ShieldCheck, Truck, Ruler, Sparkles, Users, Star } from "lucide-react";

const stats = [
  { label: "AI Fit Tolerance", value: "±0.5 in" },
  { label: "Typical Delivery", value: "7–14 days" },
  { label: "Tailor Support", value: "Local + Remote" },
];

const values = [
  {
    icon: <Ruler className="text-gold-500" size={18} />,
    title: "Precision Measurements",
    desc: "AI-assisted sizing designed for real bodies and real fabrics.",
  },
  {
    icon: <Truck className="text-gold-500" size={18} />,
    title: "Doorstep Delivery",
    desc: "Order from anywhere with clear lead times and updates.",
  },
  {
    icon: <ShieldCheck className="text-gold-500" size={18} />,
    title: "Secure & Transparent",
    desc: "Clear pricing, clear timeline, and secure checkout for every order.",
  },
  {
    icon: <Sparkles className="text-gold-500" size={18} />,
    title: "Boutique Styling",
    desc: "Curated silhouettes + fabric pairing like a luxury atelier.",
  },
];

const testimonials = [
  { name: "Mya Mya.", role: "Corporate Client", text: "The fit felt made for me. The styling advice wasn’t generic." },
  { name: "Ko Linn Linn.", role: "Wedding Groom", text: "Ordered remotely, measured fast, and the result looked clean and tailored." },
  { name: "Thiri Aung.", role: "Fashion Enthusiast", text: "Design Studio feels premium — like a boutique appointment online." },
];

export default function AboutPage() {
  return (
    <div className="min-h-screen pt-24 pb-24 bg-light-50 dark:bg-dark-950 text-[#1a1210] dark:text-zinc-50">
      <div className="max-w-6xl mx-auto px-6">
        {/* Hero */}
        <div className="text-center mb-14">
          <p className="text-[10px] font-black uppercase tracking-[0.35em] text-gold-600/90">
            SmartFit Atelier
          </p>
          <h1 className="mt-4 text-4xl md:text-6xl font-serif font-bold">
            Tailoring with taste<span className="text-gold-500">.</span>
          </h1>
          <p className="mt-4 text-sm md:text-base text-[#1a1210]/70 dark:text-zinc-400 max-w-2xl mx-auto">
            SmartFit blends boutique craftsmanship with AI-assisted measurement and styling —
            so you can design, fit, and order from anywhere with confidence.
          </p>
        </div>

        {/* Stats */}
        <div className="grid grid-cols-1 md:grid-cols-3 gap-6 mb-12">
          {stats.map((s) => (
            <div
              key={s.label}
              className="rounded-[28px] border border-black/10 dark:border-white/10 bg-white/70 dark:bg-white/5 backdrop-blur-xl p-8"
            >
              <div className="text-3xl font-serif font-bold text-gold-600">{s.value}</div>
              <div className="mt-2 text-[11px] font-bold uppercase tracking-widest text-[#1a1210]/60 dark:text-zinc-500">
                {s.label}
              </div>
            </div>
          ))}
        </div>

        {/* Values */}
        <div className="mb-14">
          <div className="flex items-center gap-3 mb-6">
            <Users className="text-gold-500" size={18} />
            <h2 className="text-xl md:text-2xl font-serif font-bold">What we stand for</h2>
          </div>

          <div className="grid grid-cols-1 md:grid-cols-2 gap-6">
            {values.map((v) => (
              <div
                key={v.title}
                className="rounded-[28px] border border-black/10 dark:border-white/10 bg-white/70 dark:bg-white/5 backdrop-blur-xl p-8"
              >
                <div className="flex items-start gap-3">
                  <div className="mt-1">{v.icon}</div>
                  <div>
                    <div className="font-bold">{v.title}</div>
                    <p className="mt-2 text-sm text-[#1a1210]/70 dark:text-zinc-400">{v.desc}</p>
                  </div>
                </div>
              </div>
            ))}
          </div>
        </div>

        {/* Testimonials */}
        <div className="mb-14">
          <div className="flex items-center gap-3 mb-6">
            <Star className="text-gold-500" size={18} />
            <h2 className="text-xl md:text-2xl font-serif font-bold">Clients love the fit</h2>
          </div>

          <div className="grid grid-cols-1 md:grid-cols-3 gap-6">
            {testimonials.map((t) => (
              <div
                key={t.name}
                className="rounded-[28px] border border-black/10 dark:border-white/10 bg-white/70 dark:bg-white/5 backdrop-blur-xl p-8"
              >
                <p className="text-sm text-[#1a1210]/80 dark:text-zinc-300 leading-relaxed">
                  “{t.text}”
                </p>
                <div className="mt-6">
                  <div className="font-bold">{t.name}</div>
                  <div className="text-[11px] uppercase tracking-widest text-[#1a1210]/60 dark:text-zinc-500">
                    {t.role}
                  </div>
                </div>
              </div>
            ))}
          </div>
        </div>

        {/* CTA */}
        <div className="rounded-[34px] border border-gold-500/20 bg-white/70 dark:bg-white/5 backdrop-blur-xl p-10 text-center">
          <h3 className="text-2xl md:text-3xl font-serif font-bold">
            Ready to design your next piece<span className="text-gold-500">?</span>
          </h3>
          <p className="mt-3 text-sm text-[#1a1210]/70 dark:text-zinc-400">
            Start in Design Studio, validate with AI measurements, then finalize in Fit Lab.
          </p>
          <div className="mt-8 flex flex-col sm:flex-row gap-3 justify-center">
            <a
              href="/design"
              className="inline-flex items-center justify-center rounded-2xl px-8 py-4 bg-gold-500 text-white font-black uppercase tracking-[0.2em] text-[11px] hover:bg-gold-600 transition-all"
            >
              Enter Design Studio
            </a>
            <a
              href="/auth"
              className="inline-flex items-center justify-center rounded-2xl px-8 py-4 bg-black/5 dark:bg-white/5 border border-black/10 dark:border-white/10 text-[#1a1210] dark:text-white font-black uppercase tracking-[0.2em] text-[11px] hover:bg-black/10 dark:hover:bg-white/10 transition-all"
            >
              Create Account
            </a>
          </div>
        </div>
      </div>
    </div>
  );
}