"use client";

import Image from "next/image";
import Link from "next/link";
import { Minus, Plus, X } from "lucide-react";
import { useCart } from "@/context/CartContext";
import { formatPrice } from "@/components/ui/PriceTag";
import { Button } from "@/components/ui/Button";
import { useState } from "react";

const COUPONS: Record<string, number> = { NASTORE10: 0.1, WELCOME5: 0.05 };

export default function CartPage() {
  const { items, updateQty, removeItem, subtotal } = useCart();
  const [coupon, setCoupon] = useState("");
  const [appliedDiscount, setAppliedDiscount] = useState(0);
  const [couponMsg, setCouponMsg] = useState("");

  function applyCoupon() {
    const code = coupon.trim().toUpperCase();
    if (COUPONS[code]) {
      setAppliedDiscount(COUPONS[code]);
      setCouponMsg(`Coupon applied: ${Math.round(COUPONS[code] * 100)}% off`);
    } else {
      setAppliedDiscount(0);
      setCouponMsg("Invalid coupon code.");
    }
  }

  const discountAmount = subtotal * appliedDiscount;
  const shipping = subtotal > 0 ? 250 : 0;
  const tax = Math.round((subtotal - discountAmount) * 0.05);
  const total = subtotal - discountAmount + shipping + tax;

  return (
    <main className="mx-auto max-w-6xl px-6 py-12">
      <h1 className="mb-8 font-display text-3xl font-semibold">Your Cart</h1>
      {items.length === 0 ? (
        <div className="py-20 text-center">
          <p className="text-neutral-500">Your cart is empty.</p>
          <Link href="/shop"><Button className="mt-6">Continue Shopping</Button></Link>
        </div>
      ) : (
        <div className="grid gap-10 lg:grid-cols-3">
          <div className="lg:col-span-2 divide-y divide-neutral-100 rounded-xl2 border border-neutral-100">
            {items.map((l) => (
              <div key={`${l.productId}-${l.color}-${l.size}`} className="flex gap-4 p-5">
                <div className="relative h-20 w-20 flex-shrink-0 overflow-hidden rounded-lg bg-haze">
                  <Image src={l.image} alt={l.name} fill className="object-cover" />
                </div>
                <div className="flex-1">
                  <p className="font-semibold">{l.name}</p>
                  {(l.color || l.size) && <p className="text-xs text-neutral-400">{[l.color, l.size].filter(Boolean).join(" / ")}</p>}
                  <p className="mt-1 text-gold-dark">{formatPrice(l.price)}</p>
                  <div className="mt-2 flex items-center gap-2">
                    <button onClick={() => updateQty(l.productId, l.quantity - 1, l.color, l.size)} className="flex h-7 w-7 items-center justify-center rounded-full border border-neutral-200"><Minus size={14} /></button>
                    <span className="w-6 text-center">{l.quantity}</span>
                    <button onClick={() => updateQty(l.productId, l.quantity + 1, l.color, l.size)} className="flex h-7 w-7 items-center justify-center rounded-full border border-neutral-200"><Plus size={14} /></button>
                  </div>
                </div>
                <div className="flex flex-col items-end justify-between">
                  <button onClick={() => removeItem(l.productId, l.color, l.size)} aria-label="Remove"><X size={18} className="text-neutral-400" /></button>
                  <p className="font-semibold">{formatPrice(l.price * l.quantity)}</p>
                </div>
              </div>
            ))}
          </div>

          <div className="h-fit rounded-xl2 border border-neutral-100 p-6">
            <h2 className="mb-4 font-display text-lg font-semibold">Order Summary</h2>
            <div className="mb-4 flex gap-2">
              <input value={coupon} onChange={(e) => setCoupon(e.target.value)} placeholder="Coupon code" className="flex-1 rounded-full border border-neutral-200 px-4 py-2 text-sm" />
              <Button size="sm" onClick={applyCoupon}>Apply</Button>
            </div>
            {couponMsg && <p className="mb-4 text-xs text-gold-dark">{couponMsg}</p>}
            <div className="space-y-2 text-sm">
              <div className="flex justify-between"><span>Subtotal</span><span>{formatPrice(subtotal)}</span></div>
              {appliedDiscount > 0 && <div className="flex justify-between text-red-600"><span>Discount</span><span>-{formatPrice(discountAmount)}</span></div>}
              <div className="flex justify-between"><span>Shipping</span><span>{formatPrice(shipping)}</span></div>
              <div className="flex justify-between"><span>Estimated Tax</span><span>{formatPrice(tax)}</span></div>
              <div className="flex justify-between border-t border-neutral-100 pt-2 text-base font-bold"><span>Total</span><span>{formatPrice(total)}</span></div>
            </div>
            <Link href="/checkout"><Button className="mt-6 w-full">Proceed to Checkout</Button></Link>
          </div>
        </div>
      )}
    </main>
  );
}
