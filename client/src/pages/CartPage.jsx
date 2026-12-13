import React from "react";
import { motion, AnimatePresence } from "framer-motion";
import { SparklesCore } from "../components/ui/SparklesCore";
import { Trash2, ShoppingBag, Minus, Plus, CreditCard } from "lucide-react";
import { useNavigate } from "react-router-dom";
import { useCart } from "../context/CartContext";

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

export default function CartPage() {
  const navigate = useNavigate();
  const { items, subtotal, removeItem, updateQty } = useCart();

  return (
    <div className="min-h-screen pt-28 pb-20 relative overflow-hidden bg-[#f3ede9] dark:bg-[#161212] text-[#1a1210] dark:text-zinc-50">
      {/* Background sparkles */}
      <div className="fixed inset-0 z-0 pointer-events-none opacity-25">
        <SparklesCore
          id="cart-sparkles"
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
      <Glow className="top-[55%] right-[8%] w-[620px] h-[620px]" />

      <div className="relative z-10 max-w-6xl mx-auto px-6">
        <div className="flex items-center gap-4 mb-12">
          <div className="p-3 rounded-2xl border border-gold-500/25 bg-gold-500/10 text-gold-700 dark:text-gold-300">
            <ShoppingBag size={24} />
          </div>
          <h1 className="text-4xl font-serif font-bold">
            Your Cart<span className="text-gold-500">.</span>
          </h1>
        </div>

        {items.length > 0 ? (
          <div className="grid grid-cols-1 lg:grid-cols-12 gap-10">
            {/* ITEM LIST */}
            <div className="lg:col-span-8 space-y-6">
              <AnimatePresence>
                {items.map((item) => (
                  <motion.div
                    key={item.id}
                    initial={{ opacity: 0, x: -20 }}
                    animate={{ opacity: 1, x: 0 }}
                    exit={{ opacity: 0, x: 20 }}
                    className="rounded-[32px] border border-black/10 dark:border-white/10 bg-white/55 dark:bg-white/5 backdrop-blur-xl p-6 flex flex-col md:flex-row items-center gap-6 shadow-[0_18px_50px_rgba(0,0,0,0.10)]"
                  >
                    <img
                      src={item.image}
                      className="w-24 h-24 rounded-2xl object-cover border border-black/10 dark:border-white/10"
                      alt={item.name}
                    />

                    <div className="flex-1 text-center md:text-left">
                      <h3 className="text-xl font-serif font-bold">
                        {item.name}
                      </h3>
                      {item.details ? (
                        <p className="text-xs mt-1 uppercase tracking-widest text-[#1a1210]/55 dark:text-white/45">
                          {item.details}
                        </p>
                      ) : null}
                    </div>

                    <div className="flex items-center gap-4 px-4 py-2 rounded-xl border border-black/10 dark:border-white/10 bg-black/5 dark:bg-white/5">
                      <button
                        onClick={() =>
                          updateQty(item.id, Math.max(1, (item.quantity || 1) - 1))
                        }
                        className="text-[#1a1210]/50 dark:text-white/60 hover:text-gold-600 dark:hover:text-gold-300 transition-colors"
                        aria-label="Decrease quantity"
                      >
                        <Minus size={16} />
                      </button>

                      <span className="font-black w-4 text-center">
                        {item.quantity}
                      </span>

                      <button
                        onClick={() => updateQty(item.id, (item.quantity || 1) + 1)}
                        className="text-[#1a1210]/50 dark:text-white/60 hover:text-gold-600 dark:hover:text-gold-300 transition-colors"
                        aria-label="Increase quantity"
                      >
                        <Plus size={16} />
                      </button>
                    </div>

                    <div className="text-right">
                      <p className="text-xl font-bold">
                        ${item.price * item.quantity}
                      </p>
                      <button
                        onClick={() => removeItem(item.id)}
                        className="text-red-500/60 hover:text-red-500 transition-colors mt-2"
                        aria-label="Remove item"
                      >
                        <Trash2 size={18} />
                      </button>
                    </div>
                  </motion.div>
                ))}
              </AnimatePresence>
            </div>

            {/* SUMMARY */}
            <div className="lg:col-span-4">
              <div className="rounded-[32px] border border-gold-500/25 bg-white/60 dark:bg-white/5 backdrop-blur-xl p-8 sticky top-28 shadow-[0_18px_60px_rgba(0,0,0,0.12)]">
                <h3 className="font-black text-[11px] uppercase tracking-[0.25em] text-[#1a1210]/70 dark:text-white/70 mb-8">
                  Summary
                </h3>

                <div className="space-y-4 mb-8 text-sm">
                  <div className="flex justify-between text-[#1a1210]/60 dark:text-white/55">
                    <span>Subtotal</span>
                    <span>${subtotal}</span>
                  </div>

                  <div className="flex justify-between text-[#1a1210]/60 dark:text-white/55">
                    <span>Shipping</span>
                    <span className="text-gold-600 dark:text-gold-300 uppercase text-[10px] font-black">
                      Calculated at next step
                    </span>
                  </div>

                  <div className="h-[1px] bg-black/10 dark:bg-white/10 my-4" />

                  <div className="flex justify-between items-center">
                    <span className="font-black">Estimated Total</span>
                    <span className="text-2xl font-serif font-bold text-gold-600 dark:text-gold-300">
                      ${subtotal}
                    </span>
                  </div>
                </div>

                <button
                  onClick={() => navigate("/checkout")}
                  className="w-full rounded-2xl bg-gold-500 hover:bg-gold-600 text-white py-5 font-black uppercase tracking-[0.2em] text-[11px] flex items-center justify-center gap-3 transition-all shadow-lg shadow-gold-500/20"
                >
                  <CreditCard size={18} /> Checkout Now
                </button>
              </div>
            </div>
          </div>
        ) : (
          <div className="text-center py-20">
            <p className="text-[#1a1210]/55 dark:text-white/45 mb-8">
              Your cart is currently empty.
            </p>
            <button
              onClick={() => navigate("/design")}
              className="rounded-2xl px-8 py-4 font-black uppercase tracking-widest text-[11px]
                         border border-black/10 dark:border-white/10 bg-white/60 dark:bg-white/5
                         hover:bg-black/5 dark:hover:bg-white/10 transition-all"
            >
              Start Designing
            </button>
          </div>
        )}
      </div>
    </div>
  );
}