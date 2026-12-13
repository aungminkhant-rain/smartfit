import React, { useMemo, useState } from "react";
import { motion } from "framer-motion";
import { SparklesCore } from "../components/ui/SparklesCore";
import { CreditCard, Truck, ShieldCheck, MapPin } from "lucide-react";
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

export default function CheckoutPage() {
  const navigate = useNavigate();
  const { items, subtotal, clearCart } = useCart();

  const [paymentMethod, setPaymentMethod] = useState("card"); // "card" | "cod"

  const shipping = useMemo(() => (subtotal > 0 ? 25 : 0), [subtotal]);
  const tax = useMemo(() => Math.round(subtotal * 0.05), [subtotal]);
  const total = subtotal + shipping + tax;

  const placeOrder = () => {
    if (items.length === 0) {
      alert("Your cart is empty.");
      navigate("/cart");
      return;
    }

    alert(
      paymentMethod === "card"
        ? "✅ Order placed (Card Payment - demo)"
        : "✅ Order placed (Cash on Delivery)"
    );

    clearCart();
    navigate("/");
  };

  return (
    <div className="min-h-screen pt-28 pb-20 relative overflow-hidden bg-[#f3ede9] dark:bg-[#161212] text-[#1a1210] dark:text-zinc-50">
      {/* Background sparkles */}
      <div className="fixed inset-0 z-0 pointer-events-none opacity-25">
        <SparklesCore
          id="checkout-sparkles"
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
        <div className="mb-12">
          <h1 className="text-3xl md:text-5xl font-serif font-bold mb-2">
            Finalize Order<span className="text-gold-500">.</span>
          </h1>
          <p className="text-[#1a1210]/55 dark:text-white/45 uppercase tracking-widest text-[10px] font-black">
            Review your bespoke configuration
          </p>
        </div>

        <div className="grid grid-cols-1 lg:grid-cols-12 gap-12">
          {/* LEFT */}
          <div className="lg:col-span-7 space-y-8">
            {/* Shipping */}
            <section className="rounded-[32px] border border-black/10 dark:border-white/10 bg-white/55 dark:bg-white/5 backdrop-blur-xl p-8 shadow-[0_18px_60px_rgba(0,0,0,0.10)]">
              <h3 className="font-black text-[11px] uppercase tracking-[0.25em] mb-8 flex items-center gap-3">
                <MapPin className="text-gold-600" size={18} /> Shipping Address
              </h3>

              <div className="grid grid-cols-1 md:grid-cols-2 gap-6">
                <div className="md:col-span-2">
                  <label className="block text-[10px] text-[#1a1210]/55 dark:text-white/45 font-black uppercase mb-2 ml-1">
                    Full Name
                  </label>
                  <input
                    type="text"
                    placeholder="Aung Min Khant"
                    className="w-full bg-white/70 dark:bg-black/20 border border-black/10 dark:border-white/10 rounded-xl px-5 py-4 focus:border-gold-500 outline-none transition-all"
                  />
                </div>

                <div className="md:col-span-2">
                  <label className="block text-[10px] text-[#1a1210]/55 dark:text-white/45 font-black uppercase mb-2 ml-1">
                    Street Address
                  </label>
                  <input
                    type="text"
                    placeholder="123 Bespoke Lane"
                    className="w-full bg-white/70 dark:bg-black/20 border border-black/10 dark:border-white/10 rounded-xl px-5 py-4 focus:border-gold-500 outline-none transition-all"
                  />
                </div>

                <div>
                  <label className="block text-[10px] text-[#1a1210]/55 dark:text-white/45 font-black uppercase mb-2 ml-1">
                    City
                  </label>
                  <input
                    type="text"
                    placeholder="Yangon"
                    className="w-full bg-white/70 dark:bg-black/20 border border-black/10 dark:border-white/10 rounded-xl px-5 py-4 focus:border-gold-500 outline-none transition-all"
                  />
                </div>

                <div>
                  <label className="block text-[10px] text-[#1a1210]/55 dark:text-white/45 font-black uppercase mb-2 ml-1">
                    Postal Code
                  </label>
                  <input
                    type="text"
                    placeholder="11011"
                    className="w-full bg-white/70 dark:bg-black/20 border border-black/10 dark:border-white/10 rounded-xl px-5 py-4 focus:border-gold-500 outline-none transition-all"
                  />
                </div>
              </div>
            </section>

            {/* Payment */}
            <section className="rounded-[32px] border border-black/10 dark:border-white/10 bg-white/55 dark:bg-white/5 backdrop-blur-xl p-8 shadow-[0_18px_60px_rgba(0,0,0,0.10)]">
              <h3 className="font-black text-[11px] uppercase tracking-[0.25em] mb-8 flex items-center gap-3">
                <CreditCard className="text-gold-600" size={18} /> Payment Method
              </h3>

              <div className="space-y-5">
                <label className="flex items-center gap-3 cursor-pointer">
                  <input
                    type="radio"
                    name="payment"
                    checked={paymentMethod === "card"}
                    onChange={() => setPaymentMethod("card")}
                  />
                  <span className="font-medium">Pay with Credit / Debit Card</span>
                </label>

                {paymentMethod === "card" && (
                  <div className="space-y-6 pt-2">
                    <div className="relative">
                      <label className="block text-[10px] text-[#1a1210]/55 dark:text-white/45 font-black uppercase mb-2 ml-1">
                        Card Number
                      </label>
                      <input
                        type="text"
                        placeholder="0000 0000 0000 0000"
                        className="w-full bg-white/70 dark:bg-black/20 border border-black/10 dark:border-white/10 rounded-xl px-5 py-4 focus:border-gold-500 outline-none transition-all"
                      />
                      <div className="absolute right-4 bottom-4 flex gap-2">
                        <div className="w-8 h-5 bg-black/10 dark:bg-white/10 rounded shadow-sm" />
                        <div className="w-8 h-5 bg-black/15 dark:bg-white/15 rounded shadow-sm" />
                      </div>
                    </div>

                    <div className="grid grid-cols-2 gap-6">
                      <div>
                        <label className="block text-[10px] text-[#1a1210]/55 dark:text-white/45 font-black uppercase mb-2 ml-1">
                          Expiry Date
                        </label>
                        <input
                          type="text"
                          placeholder="MM / YY"
                          className="w-full bg-white/70 dark:bg-black/20 border border-black/10 dark:border-white/10 rounded-xl px-5 py-4 focus:border-gold-500 outline-none transition-all"
                        />
                      </div>
                      <div>
                        <label className="block text-[10px] text-[#1a1210]/55 dark:text-white/45 font-black uppercase mb-2 ml-1">
                          CVV
                        </label>
                        <input
                          type="password"
                          placeholder="***"
                          className="w-full bg-white/70 dark:bg-black/20 border border-black/10 dark:border-white/10 rounded-xl px-5 py-4 focus:border-gold-500 outline-none transition-all"
                        />
                      </div>
                    </div>

                    <div className="text-[11px] text-[#1a1210]/55 dark:text-white/45">
                      * Demo UI only. Real card processing later (Stripe recommended).
                    </div>
                  </div>
                )}

                <label className="flex items-center gap-3 cursor-pointer pt-2">
                  <input
                    type="radio"
                    name="payment"
                    checked={paymentMethod === "cod"}
                    onChange={() => setPaymentMethod("cod")}
                  />
                  <span className="font-medium">Cash on Delivery (COD)</span>
                </label>

                {paymentMethod === "cod" && (
                  <div className="text-[11px] text-[#1a1210]/55 dark:text-white/45 pt-1">
                    COD: You will pay the courier when your order arrives.
                  </div>
                )}
              </div>
            </section>
          </div>

          {/* RIGHT: SUMMARY */}
          <div className="lg:col-span-5">
            <div className="sticky top-28 space-y-6">
              <div className="rounded-[32px] border border-gold-500/25 bg-white/60 dark:bg-white/5 backdrop-blur-xl p-8 shadow-[0_18px_60px_rgba(0,0,0,0.12)] relative overflow-hidden">
                <div className="absolute top-0 right-0 w-32 h-32 bg-gold-500/10 rounded-full -mr-16 -mt-16 blur-3xl" />

                <h3 className="font-black text-[11px] uppercase tracking-[0.2em] mb-8 border-b border-black/10 dark:border-white/10 pb-4">
                  Order Summary
                </h3>

                {items.length === 0 ? (
                  <div className="text-[#1a1210]/60 dark:text-white/55">
                    Cart is empty.{" "}
                    <button
                      onClick={() => navigate("/cart")}
                      className="text-gold-600 dark:text-gold-300 hover:text-[#1a1210] dark:hover:text-white underline"
                    >
                      Go back to cart
                    </button>
                  </div>
                ) : (
                  <>
                    <div className="space-y-4 mb-8">
                      {items.map((i) => (
                        <div key={i.id} className="flex justify-between text-sm">
                          <span className="text-[#1a1210]/70 dark:text-white/75">
                            {i.name} × {i.quantity}
                          </span>
                          <span className="font-medium">
                            ${i.price * i.quantity}
                          </span>
                        </div>
                      ))}
                    </div>

                    <div className="space-y-3 pt-6 border-t border-black/10 dark:border-white/10 mb-6 text-sm">
                      <div className="flex justify-between">
                        <span className="text-[#1a1210]/55 dark:text-white/45">Subtotal</span>
                        <span className="text-[#1a1210]/75 dark:text-white/75 font-medium">${subtotal}</span>
                      </div>
                      <div className="flex justify-between">
                        <span className="text-[#1a1210]/55 dark:text-white/45">Shipping</span>
                        <span className="text-[#1a1210]/75 dark:text-white/75 font-medium">${shipping}</span>
                      </div>
                      <div className="flex justify-between">
                        <span className="text-[#1a1210]/55 dark:text-white/45">Estimated Tax</span>
                        <span className="text-[#1a1210]/75 dark:text-white/75 font-medium">${tax}</span>
                      </div>
                    </div>

                    <div className="flex justify-between items-center pt-6 border-t border-gold-500/30">
                      <span className="font-black uppercase tracking-widest text-xs">
                        Total Investment
                      </span>
                      <span className="text-3xl font-serif font-bold text-gold-600 dark:text-gold-300">
                        ${total}
                      </span>
                    </div>

                    <motion.button
                      whileTap={{ scale: 0.98 }}
                      onClick={placeOrder}
                      className="w-full mt-10 bg-gold-500 hover:bg-gold-600 text-white py-5 rounded-2xl font-black uppercase tracking-[0.2em] text-[11px] shadow-lg shadow-gold-500/20 transition-all"
                    >
                      Place Bespoke Order
                    </motion.button>

                    <div className="mt-4 text-[11px] text-[#1a1210]/55 dark:text-white/45">
                      Payment:{" "}
                      <span className="text-[#1a1210] dark:text-white font-black">
                        {paymentMethod === "card"
                          ? "Credit/Debit Card"
                          : "Cash on Delivery"}
                      </span>
                    </div>
                  </>
                )}
              </div>

              {/* Trust Badges */}
              <div className="grid grid-cols-2 gap-4">
                <div className="rounded-2xl border border-black/10 dark:border-white/10 bg-white/55 dark:bg-white/5 p-4 flex items-center gap-3">
                  <ShieldCheck className="text-gold-600" size={20} />
                  <span className="text-[10px] text-[#1a1210]/55 dark:text-white/45 font-black uppercase tracking-tighter leading-tight">
                    Secure Encryption
                  </span>
                </div>
                <div className="rounded-2xl border border-black/10 dark:border-white/10 bg-white/55 dark:bg-white/5 p-4 flex items-center gap-3">
                  <Truck className="text-gold-600" size={20} />
                  <span className="text-[10px] text-[#1a1210]/55 dark:text-white/45 font-black uppercase tracking-tighter leading-tight">
                    Global Express
                  </span>
                </div>
              </div>

              {/* Back link */}
              <button
                onClick={() => navigate("/cart")}
                className="text-[#1a1210]/55 dark:text-white/45 hover:text-gold-600 dark:hover:text-gold-300 transition-colors text-sm"
              >
                ← Back to cart
              </button>
            </div>
          </div>
        </div>
      </div>
    </div>
  );
}