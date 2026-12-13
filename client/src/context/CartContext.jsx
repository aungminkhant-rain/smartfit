// src/context/CartContext.jsx
import React, { createContext, useContext, useEffect, useMemo, useState } from "react";

const CartContext = createContext(null);

const STORAGE_KEY = "smartfit_cart";

function safeParse(v) {
  try {
    return JSON.parse(v);
  } catch {
    return null;
  }
}

export function CartProvider({ children }) {
  const [items, setItems] = useState(() => {
    const saved = safeParse(sessionStorage.getItem(STORAGE_KEY) || "");
    return Array.isArray(saved) ? saved : [];
  });

  useEffect(() => {
    sessionStorage.setItem(STORAGE_KEY, JSON.stringify(items));
  }, [items]);

  const addItem = (item) => {
    setItems((prev) => {
      const found = prev.find((x) => x.id === item.id);
      if (found) {
        return prev.map((x) => (x.id === item.id ? { ...x, quantity: x.quantity + (item.quantity || 1) } : x));
      }
      return [...prev, { ...item, quantity: item.quantity || 1 }];
    });
  };

  const removeItem = (id) => setItems((prev) => prev.filter((x) => x.id !== id));

  const setQty = (id, qty) => {
    setItems((prev) =>
      prev
        .map((x) => (x.id === id ? { ...x, quantity: Math.max(1, qty) } : x))
        .filter((x) => x.quantity > 0)
    );
  };

  const clearCart = () => setItems([]);

  const subtotal = useMemo(
    () => items.reduce((acc, item) => acc + item.price * item.quantity, 0),
    [items]
  );

  const count = useMemo(() => items.reduce((acc, item) => acc + item.quantity, 0), [items]);

  const value = useMemo(
    () => ({ items, subtotal, count, addItem, removeItem, setQty, clearCart }),
    [items, subtotal, count]
  );

  return <CartContext.Provider value={value}>{children}</CartContext.Provider>;
}

export function useCart() {
  const ctx = useContext(CartContext);
  if (!ctx) throw new Error("useCart must be used inside <CartProvider>");
  return ctx;
}