"use client";

import { createContext, useContext, useEffect, useState, ReactNode } from "react";
import { CartItem } from "@/types";

interface CartContextValue {
  items: CartItem[];
  addItem: (item: CartItem) => void;
  removeItem: (productId: string, color?: string, size?: string) => void;
  updateQty: (productId: string, qty: number, color?: string, size?: string) => void;
  clearCart: () => void;
  subtotal: number;
  count: number;
}

const CartContext = createContext<CartContextValue | undefined>(undefined);
const STORAGE_KEY = "na-store-cart";

function sameLine(a: CartItem, productId: string, color?: string, size?: string) {
  return a.productId === productId && a.color === color && a.size === size;
}

export function CartProvider({ children }: { children: ReactNode }) {
  const [items, setItems] = useState<CartItem[]>([]);
  const [hydrated, setHydrated] = useState(false);

  // Load from localStorage on mount (client only)
  useEffect(() => {
    try {
      const raw = window.localStorage.getItem(STORAGE_KEY);
      if (raw) setItems(JSON.parse(raw));
    } catch {
      /* ignore corrupt storage */
    }
    setHydrated(true);
  }, []);

  // Persist on every change, after initial hydration
  useEffect(() => {
    if (!hydrated) return;
    window.localStorage.setItem(STORAGE_KEY, JSON.stringify(items));
  }, [items, hydrated]);

  function addItem(item: CartItem) {
    setItems((prev) => {
      const existing = prev.find((l) => sameLine(l, item.productId, item.color, item.size));
      if (existing) {
        return prev.map((l) =>
          sameLine(l, item.productId, item.color, item.size)
            ? { ...l, quantity: l.quantity + item.quantity }
            : l
        );
      }
      return [...prev, item];
    });
  }

  function removeItem(productId: string, color?: string, size?: string) {
    setItems((prev) => prev.filter((l) => !sameLine(l, productId, color, size)));
  }

  function updateQty(productId: string, qty: number, color?: string, size?: string) {
    setItems((prev) =>
      qty <= 0
        ? prev.filter((l) => !sameLine(l, productId, color, size))
        : prev.map((l) => (sameLine(l, productId, color, size) ? { ...l, quantity: qty } : l))
    );
  }

  function clearCart() {
    setItems([]);
  }

  const subtotal = items.reduce((sum, l) => sum + l.price * l.quantity, 0);
  const count = items.reduce((sum, l) => sum + l.quantity, 0);

  return (
    <CartContext.Provider value={{ items, addItem, removeItem, updateQty, clearCart, subtotal, count }}>
      {children}
    </CartContext.Provider>
  );
}

export function useCart() {
  const ctx = useContext(CartContext);
  if (!ctx) throw new Error("useCart must be used within CartProvider");
  return ctx;
}
