import React, { useMemo, useState } from "react";
import { motion, AnimatePresence } from "framer-motion";
import { SparklesCore } from "../components/ui/SparklesCore";
import { X, Ruler, Clock, Tag, Plus, Search } from "lucide-react";
import { useNavigate } from "react-router-dom";

/* ------------------- DATA (IMAGES UPDATED) ------------------- */
const products = {
  Male: [
    {
      id: "m1",
      name: "Heritage Executive Overcoat",
      type: "Classic Fit",
      price: 850,
      image: "/men/men1.jpg",
      tag: "Atelier Pick",
      clothingType: "coat",
    },
    {
      id: "m2",
      name: "Royal Midnight Tux Coat",
      type: "Midnight Velvet",
      price: 1200,
      image: "/men/men2.jpg",
      tag: "Evening",
      clothingType: "coat",
    },
    {
      id: "m3",
      name: "Obsidian Trench Coat",
      type: "Premium Cotton",
      price: 150,
      image: "/men/men3.jpg",
      tag: "Essential",
      clothingType: "coat",
    },
    {
      id: "m4",
      name: "Ivory Signature Dress Shirt",
      type: "Linen Blend",
      price: 300,
      image: "/men/men4.jpg",
      tag: "Summer",
      clothingType: "coat",
    },
    {
      id: "m5",
      name: "Modern Luxe Blazer",
      type: "Heavy Wool",
      price: 550,
      image: "/men/men5.jpg",
      tag: "Winter",
      clothingType: "coat",
    },
    {
      id: "m6",
      name: "Plum Casual Shirt",
      type: "Khaki Twill",
      price: 220,
      image: "/men/men6.jpg",
      tag: "Adventure",
      clothingType: "coat",
    },
  ],
  Female: [
    {
      id: "f1",
      name: "Burgundy Grace Gown",
      type: "Silk Couture",
      price: 1100,
      image: "/women/women1.jpg",
      tag: "Atelier Pick",
      clothingType: "dress",
    },
    {
      id: "f2",
      name: "Midnight Classic Dress",
      type: "Silk Blend",
      price: 750,
      image: "/women/women2.jpg",
      tag: "Trending",
      clothingType: "dress",
    },
    {
      id: "f3",
      name: "Velvet Ribbon Dress",
      type: "Fine Wool",
      price: 650,
      image: "/women/women3.jpg",
      tag: "Workwear",
      clothingType: "dress",
    },
    {
      id: "f4",
      name: "Ivory Pearl Evening Gown",
      type: "Chiffon",
      price: 400,
      image: "/women/women4.jpg",
      tag: "Seasonal",
      clothingType: "dress",
    },
    {
      id: "f5",
      name: "Crimson Royale Gown",
      type: "Gabardine",
      price: 450,
      image: "/women/women5.jpg",
      tag: "Classic",
      clothingType: "dress",
    },
    {
      id: "f6",
      name: "Sapphire Night Gown",
      type: "Linen",
      price: 280,
      image: "/women/women6.jpg",
      tag: "Boho",
      clothingType: "dress",
    },
  ],
};

const fabrics = [
  { id: "wool", name: "Italian Wool", priceMod: 0, inStock: true, note: "Structured & timeless" },
  { id: "silk", name: "Royal Silk", priceMod: 200, inStock: false, note: "Soft drape, couture feel" },
];

/* ------------------- UI: soft luxury glow ------------------- */
function Glow({ className }) {
  return (
    <div
      className={`pointer-events-none absolute rounded-full blur-[140px] opacity-30 dark:opacity-20 ${className}`}
      style={{
        background: "radial-gradient(circle at center, rgba(181,101,118,0.45), transparent 65%)",
      }}
    />
  );
}

export default function DesignPage() {
  const [activeCategory, setActiveCategory] = useState("Male");
  const [selectedProduct, setSelectedProduct] = useState(null);
  const [query, setQuery] = useState("");
  const navigate = useNavigate();

  const visibleProducts = useMemo(() => {
    const list = products[activeCategory] || [];
    const q = query.trim().toLowerCase();

    return list.filter((p) => {
      if (!q) return true;
      return (
        p.name.toLowerCase().includes(q) ||
        p.type.toLowerCase().includes(q) ||
        p.tag.toLowerCase().includes(q)
      );
    });
  }, [activeCategory, query]);

  return (
    <div className="min-h-screen pt-24 pb-28 relative overflow-x-hidden bg-[#f3ede9] dark:bg-[#161212] text-[#1a1210] dark:text-zinc-50">
      {/* Background */}
      <div className="fixed inset-0 z-0 pointer-events-none opacity-25">
        <SparklesCore
          id="design-sparkles"
          background="transparent"
          minSize={0.35}
          maxSize={1.0}
          particleDensity={18}
          className="w-full h-full"
          particleColor="#B56576"
          speed={0.12}
        />
      </div>

      <Glow className="top-[10%] left-[6%] w-[520px] h-[520px]" />
      <Glow className="top-[55%] right-[8%] w-[620px] h-[620px]" />

      <div className="relative z-10 max-w-7xl mx-auto px-6">
        {/* Header */}
        <div className="text-center mb-10">
          <p className="text-[10px] font-black uppercase tracking-[0.35em] text-gold-600/90">
            SmartFit Atelier
          </p>

          <h1 className="mt-4 text-4xl md:text-6xl font-serif font-bold">
            Design Studio<span className="text-gold-500">.</span>
          </h1>

          <p className="mt-4 text-sm md:text-base text-[#1a1210]/65 dark:text-zinc-400 max-w-2xl mx-auto">
            Choose a silhouette, select a fabric, then validate sizing in Measurement Lab — like a boutique appointment,
            online.
          </p>
        </div>

        {/* Controls (NOW ONLY 2 BOXES) */}
        <div className="mb-10">
          <div className="grid grid-cols-1 lg:grid-cols-2 gap-4">
            {/* Category */}
            <div className="rounded-[24px] border border-black/10 dark:border-white/10 bg-white/55 dark:bg-white/5 backdrop-blur-xl p-2 flex items-center justify-between">
              {["Male", "Female"].map((cat) => (
                <button
                  key={cat}
                  onClick={() => setActiveCategory(cat)}
                  className={`w-1/2 px-5 py-3 rounded-[20px] text-[11px] font-black uppercase tracking-[0.22em] transition-all ${
                    activeCategory === cat
                      ? "bg-gold-500 text-white shadow-lg shadow-gold-500/20"
                      : "text-[#1a1210]/60 dark:text-white/70 hover:text-gold-600 dark:hover:text-gold-300"
                  }`}
                >
                  {cat}
                </button>
              ))}
            </div>

            {/* Search */}
            <div className="rounded-[24px] border border-black/10 dark:border-white/10 bg-white/55 dark:bg-white/5 backdrop-blur-xl p-2 flex items-center gap-2">
              <div className="w-11 h-11 rounded-[18px] grid place-items-center bg-black/5 dark:bg-white/5 border border-black/10 dark:border-white/10">
                <Search size={18} className="text-gold-600" />
              </div>
              <input
                value={query}
                onChange={(e) => setQuery(e.target.value)}
                placeholder="Search by name or tag…"
                className="w-full bg-transparent outline-none px-2 text-sm placeholder:text-[#1a1210]/40 dark:placeholder:text-white/30"
              />
              {query && (
                <button
                  onClick={() => setQuery("")}
                  className="px-3 py-2 rounded-xl text-[11px] font-black uppercase tracking-widest text-[#1a1210]/60 dark:text-white/60 hover:text-gold-600"
                >
                  Clear
                </button>
              )}
            </div>
          </div>

          {/* Results count */}
          <div className="mt-4 flex items-center justify-between text-[11px] font-black uppercase tracking-[0.25em] text-[#1a1210]/45 dark:text-white/35">
            <span>{activeCategory} collection</span>
            <span>Showing {visibleProducts.length}</span>
          </div>
        </div>

        {/* Grid */}
        {visibleProducts.length === 0 ? (
          <div className="rounded-[32px] border border-black/10 dark:border-white/10 bg-white/55 dark:bg-white/5 backdrop-blur-xl p-10 text-center">
            <div className="text-gold-600 font-black uppercase tracking-[0.35em] text-[10px]">
              No matches
            </div>
            <div className="mt-3 text-sm text-[#1a1210]/70 dark:text-zinc-400">
              Try searching different keywords.
            </div>
          </div>
        ) : (
          <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-3 gap-6 md:gap-8">
            {visibleProducts.map((product) => (
              <BoutiqueCard key={product.id} product={product} onClick={() => setSelectedProduct(product)} />
            ))}
          </div>
        )}
      </div>

      <AnimatePresence>
        {selectedProduct && (
          <CustomizerModal
            product={selectedProduct}
            onClose={() => setSelectedProduct(null)}
            onTakeMeasurement={() =>
              navigate("/measure", { state: { clothingType: selectedProduct.clothingType } })
            }
          />
        )}
      </AnimatePresence>
    </div>
  );
}

/* ------------------- CARD (UI ONLY) ------------------- */
function BoutiqueCard({ product, onClick }) {
  return (
    <motion.button
      type="button"
      onClick={onClick}
      initial={{ opacity: 0, y: 18 }}
      animate={{ opacity: 1, y: 0 }}
      whileHover={{ y: -5 }}
      whileTap={{ scale: 0.99 }}
      className="text-left group rounded-[32px] overflow-hidden border border-black/10 dark:border-white/10 bg-white/60 dark:bg-white/5 backdrop-blur-xl shadow-[0_18px_50px_rgba(0,0,0,0.10)]"
    >
      <div className="relative aspect-[4/5] overflow-hidden">
        <img
          src={product.image}
          alt={product.name}
          className="h-full w-full object-cover transition-transform duration-700 group-hover:scale-105"
        />
        <div className="absolute inset-0 bg-gradient-to-t from-black/55 via-black/10 to-transparent" />

        <div className="absolute top-4 left-4 flex items-center gap-2 px-3 py-2 rounded-2xl bg-white/70 dark:bg-black/35 backdrop-blur border border-black/10 dark:border-white/10">
          <Tag size={14} className="text-gold-600" />
          <span className="text-[10px] font-black uppercase tracking-widest text-[#1a1210]/75 dark:text-white/80">
            {product.tag}
          </span>
        </div>

        <div className="absolute top-4 right-4 px-4 py-2 rounded-2xl bg-gold-500 text-white font-black text-sm shadow-lg shadow-gold-500/20">
          ${product.price}
        </div>
      </div>

      <div className="p-7">
        <h3 className="text-xl md:text-2xl font-serif font-bold group-hover:text-gold-600 transition-colors">
          {product.name}
        </h3>
        <p className="mt-2 text-sm text-[#1a1210]/65 dark:text-zinc-400">{product.type}</p>

        <div className="mt-6">
          <div className="w-full h-12 rounded-2xl border border-black/10 dark:border-white/10 bg-black/5 dark:bg-white/5 flex items-center justify-center gap-2 text-[11px] font-black uppercase tracking-[0.22em] text-[#1a1210]/80 dark:text-white/85 group-hover:bg-gold-500 group-hover:text-white transition-all">
            <Plus size={16} />
            Customize piece
          </div>
        </div>
      </div>
    </motion.button>
  );
}

/* ------------------- MODAL (LOGIC UNCHANGED) ------------------- */
function CustomizerModal({ product, onClose, onTakeMeasurement }) {
  const [fabric, setFabric] = useState(fabrics[0]);
  const delivery = fabric.inStock ? "7 Days (Express)" : "3–4 Weeks (Custom Order)";
  const total = product.price + fabric.priceMod;

  return (
    <div className="fixed inset-0 z-[100] flex items-center justify-center p-4 bg-black/70 backdrop-blur-md">
      <motion.div
        initial={{ scale: 0.96, opacity: 0, y: 12 }}
        animate={{ scale: 1, opacity: 1, y: 0 }}
        exit={{ scale: 0.98, opacity: 0, y: 10 }}
        className="relative max-w-6xl w-full overflow-hidden rounded-[36px] border border-white/10 bg-white/92 dark:bg-[#120F10] shadow-2xl"
      >
        <button
          onClick={onClose}
          className="absolute top-5 right-5 z-50 p-3 rounded-full bg-black/10 dark:bg-white/10 hover:bg-gold-500 hover:text-white transition-all"
          aria-label="Close"
        >
          <X size={20} />
        </button>

        <div className="flex flex-col md:flex-row">
          <div className="w-full md:w-1/2 h-72 md:h-auto relative">
            <img src={product.image} alt={product.name} className="h-full w-full object-cover" />
            <div className="absolute inset-0 bg-gradient-to-t from-black/55 via-black/20 to-transparent" />

            <div className="absolute bottom-6 left-6 right-6">
              <div className="inline-flex items-center gap-2 px-3 py-2 rounded-2xl bg-white/75 dark:bg-black/35 backdrop-blur border border-black/10 dark:border-white/10">
                <Tag size={14} className="text-gold-600" />
                <span className="text-[10px] font-black uppercase tracking-widest text-[#1a1210]/75 dark:text-white/80">
                  {product.tag}
                </span>
              </div>
              <h2 className="mt-4 text-3xl md:text-4xl font-serif font-bold text-white">{product.name}</h2>
              <p className="mt-2 text-white/75 text-sm">{product.type}</p>
            </div>
          </div>

          <div className="w-full md:w-1/2 p-8 md:p-10">
            <div className="flex items-center justify-between">
              <div className="text-[10px] font-black uppercase tracking-[0.35em] text-gold-700">
                Select material
              </div>
              <div className="text-sm font-black text-[#1a1210]/60 dark:text-white/60">
                Base ${product.price}
              </div>
            </div>

            <div className="mt-6 grid grid-cols-1 sm:grid-cols-2 gap-4">
              {fabrics.map((f) => {
                const active = fabric.id === f.id;
                return (
                  <button
                    key={f.id}
                    onClick={() => setFabric(f)}
                    className={`p-5 rounded-[22px] border text-left transition-all ${
                      active
                        ? "border-gold-500 bg-gold-500/10 shadow-lg shadow-gold-500/10"
                        : "border-black/10 dark:border-white/10 bg-white/60 dark:bg-white/5 hover:bg-black/5 dark:hover:bg-white/10"
                    }`}
                  >
                    <div className="flex items-start justify-between gap-3">
                      <div>
                        <div className="font-bold text-[#1a1210] dark:text-white">{f.name}</div>
                        <div className="mt-1 text-sm text-[#1a1210]/65 dark:text-zinc-400">{f.note}</div>
                      </div>
                      <div className="text-right">
                        <div className="text-sm font-black text-gold-700">
                          {f.priceMod === 0 ? "+$0" : `+$${f.priceMod}`}
                        </div>
                        <div
                          className={`mt-1 text-[10px] font-black uppercase tracking-widest ${
                            f.inStock ? "text-emerald-600" : "text-[#1a1210]/40 dark:text-white/35"
                          }`}
                        >
                          {f.inStock ? "In stock" : "Made to order"}
                        </div>
                      </div>
                    </div>
                  </button>
                );
              })}
            </div>

            <div className="mt-8 rounded-[26px] border border-black/10 dark:border-white/10 bg-white/70 dark:bg-white/5 backdrop-blur-xl p-6">
              <div className="flex items-center justify-between">
                <div className="flex items-center gap-2 text-[#1a1210]/60 dark:text-white/60 text-xs font-black uppercase tracking-widest">
                  <Clock size={14} />
                  {delivery}
                </div>
                <div className="text-2xl font-black text-gold-700">${total}</div>
              </div>

              <button
                onClick={onTakeMeasurement}
                className="mt-5 w-full rounded-2xl bg-gold-500 hover:bg-gold-600 text-white py-4 font-black uppercase tracking-[0.22em] text-[11px] transition-all shadow-lg shadow-gold-500/20 flex items-center justify-center gap-3"
              >
                <Ruler size={18} />
                Take measurements
              </button>

              <p className="mt-4 text-[11px] text-[#1a1210]/55 dark:text-white/45 leading-relaxed">
                We’ll generate a fit profile for your selected piece, then refine in Fit Lab.
              </p>
            </div>
          </div>
        </div>
      </motion.div>
    </div>
  );
}