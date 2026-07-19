"use client";

import Image from "next/image";
import Link from "next/link";
import { X, Minus, Plus } from "lucide-react";
import { useCart } from "@/context/CartContext";
import { formatPrice } from "@/components/ui/PriceTag";
import { Button } from "@/components/ui/Button";

export function CartDrawer({ open, onClose }: { open: boolean; onClose: () => void }) {
  const { items, updateQty, removeItem, subtotal } = useCart();

  return (
    <>
      {open && <div className="fixed inset-0 z-[60] bg-black/40" onClick={onClose} />}
      <aside
        className={`fixed right-0 top-0 z-[70] h-full w-full max-w-md transform bg-white shadow-2xl transition-transform duration-300 ${
          open ? "translate-x-0" : "translate-x-full"
        }`}
      >
        <div className="flex items-center justify-between border-b border-neutral-100 px-6 py-5">
          <h3 className="font-display text-lg font-semibold">Your Cart</h3>
          <button onClick={onClose} aria-label="Close cart"><X size={20} /></button>
        </div>

        <div className="flex h-[calc(100%-180px)] flex-col gap-4 overflow-y-auto px-6 py-4">
          {items.length === 0 && <p className="text-sm text-neutral-500">Your cart is empty.</p>}
          {items.map((l) => (
            <div key={`${l.productId}-${l.color}-${l.size}`} className="flex gap-3 border-b border-neutral-50 pb-4">
              <div className="relative h-16 w-16 flex-shrink-0 overflow-hidden rounded-lg bg-haze">
                <Image src={l.image} alt={l.name} fill className="object-cover" />
              </div>
              <div className="flex-1">
                <p className="text-sm font-semibold">{l.name}</p>
                {(l.color || l.size) && (
                  <p className="text-xs text-neutral-400">{[l.color, l.size].filter(Boolean).join(" / ")}</p>
                )}
                <p className="text-sm text-gold-dark">{formatPrice(l.price)}</p>
                <div className="mt-2 flex items-center gap-2">
                  <button onClick={() => updateQty(l.productId, l.quantity - 1, l.color, l.size)} className="flex h-6 w-6 items-center justify-center rounded-full border border-neutral-200">
                    <Minus size={12} />
                  </button>
                  <span className="w-5 text-center text-sm">{l.quantity}</span>
                  <button onClick={() => updateQty(l.productId, l.quantity + 1, l.color, l.size)} className="flex h-6 w-6 items-center justify-center rounded-full border border-neutral-200">
                    <Plus size={12} />
                  </button>
                  <button onClick={() => removeItem(l.productId, l.color, l.size)} className="ml-auto text-xs text-neutral-400 underline">
                    Remove
                  </button>
                </div>
              </div>
            </div>
          ))}
        </div>

        <div className="absolute bottom-0 w-full border-t border-neutral-100 bg-white px-6 py-5">
          <div className="mb-4 flex items-center justify-between font-semibold">
            <span>Subtotal</span>
            <span>{formatPrice(subtotal)}</span>
          </div>
          <Link href="/checkout" onClick={onClose}>
            <Button className="w-full">Checkout</Button>
          </Link>
        </div>
      </aside>
    </>
  );
}
