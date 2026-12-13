import React, { useEffect, useState } from "react";
import { collection, query, where, orderBy, getDocs } from "firebase/firestore";
import { db } from "../lib/firebase";
import { useAuth } from "../context/AuthContext";
import { SparklesCore } from "../components/ui/SparklesCore";
import { Package } from "lucide-react";

export default function OrdersPage() {
  const { user } = useAuth();
  const [orders, setOrders] = useState([]);
  const [busy, setBusy] = useState(true);

  useEffect(() => {
    const load = async () => {
      try {
        const q = query(
          collection(db, "orders"),
          where("userId", "==", user.uid),
          orderBy("createdAt", "desc")
        );

        const snap = await getDocs(q);
        setOrders(snap.docs.map((d) => ({ id: d.id, ...d.data() })));
      } catch (e) {
        console.error(e);
      } finally {
        setBusy(false);
      }
    };

    load();
  }, [user]);

  return (
    <div className="min-h-screen pt-28 pb-20 bg-[#09090b] text-white relative overflow-hidden">
      <div className="fixed inset-0 z-0 pointer-events-none">
        <SparklesCore
          id="orders-sparkles"
          background="transparent"
          minSize={0.4}
          maxSize={1}
          particleDensity={15}
          className="w-full h-full"
          particleColor="#D4AF37"
          speed={0.18}
        />
      </div>

      <div className="relative z-10 max-w-5xl mx-auto px-6">
        <h1 className="text-4xl md:text-5xl font-serif font-bold mb-10">
          Your Orders<span className="text-gold-500">.</span>
        </h1>

        {busy ? (
          <p className="text-zinc-400">Loading orders...</p>
        ) : orders.length === 0 ? (
          <p className="text-zinc-400">No orders yet.</p>
        ) : (
          <div className="space-y-6">
            {orders.map((o) => (
              <div
                key={o.id}
                className="bg-zinc-900/50 border border-white/10 rounded-3xl p-6"
              >
                <div className="flex items-center justify-between gap-4 mb-4">
                  <div className="flex items-center gap-3">
                    <Package className="text-gold-500" size={18} />
                    <div className="font-bold uppercase text-xs tracking-widest">
                      Order #{o.id.slice(0, 6)}
                    </div>
                  </div>
                  <div className="text-gold-500 font-bold">${o.total}</div>
                </div>

                <div className="text-sm text-zinc-400 mb-1">
                  Payment:{" "}
                  <span className="text-white">
                    {o.paymentMethod === "card" ? "Card" : "Cash on Delivery"}
                  </span>
                </div>

                <div className="text-sm text-zinc-400 mb-4">
                  Status: <span className="text-white">{o.status || "Processing"}</span>
                </div>

                <div className="border-t border-white/10 pt-4 space-y-2">
                  {(o.items || []).map((i) => (
                    <div key={i.id} className="flex justify-between text-sm">
                      <span className="text-zinc-300">
                        {i.name} × {i.quantity}
                      </span>
                      <span className="text-white">${i.price * i.quantity}</span>
                    </div>
                  ))}
                </div>
              </div>
            ))}
          </div>
        )}
      </div>
    </div>
  );
}