"use client";

import { useRouter } from "next/navigation";
import { useState } from "react";
import { useCart } from "@/context/CartContext";
import { formatPrice } from "@/components/ui/PriceTag";
import { Button } from "@/components/ui/Button";
import { StripeCardForm } from "@/components/cart/StripeCardForm";

type PayMethod = "cod" | "stripe" | "paypal" | "bank_transfer";

export default function CheckoutPage() {
  const router = useRouter();
  const { items, subtotal, clearCart } = useCart();
  const [payMethod, setPayMethod] = useState<PayMethod>("cod");
  const [name, setName] = useState("");
  const [line1, setLine1] = useState("");
  const [city, setCity] = useState("");
  const [phone, setPhone] = useState("");
  const [notes, setNotes] = useState("");
  const [placing, setPlacing] = useState(false);
  const [error, setError] = useState<string | null>(null);

  const shippingFee = subtotal > 0 ? 250 : 0;
  const tax = Math.round(subtotal * 0.05);
  const total = subtotal + shippingFee + tax;

  async function submitOrder() {
    setError(null);
    if (!name || !line1 || !city || !phone) {
      setError("Please fill in your full shipping address and phone number.");
      return;
    }
    setPlacing(true);
    try {
      const res = await fetch("/api/orders", {
        method: "POST",
        headers: { "Content-Type": "application/json" },
        body: JSON.stringify({
          items: items.map((l) => ({ productId: l.productId, name: l.name, image: l.image, price: l.price, quantity: l.quantity })),
          subtotal,
          shippingFee,
          tax,
          discount: 0,
          total,
          shippingAddress: { name, line1, city, phone },
          paymentMethod: payMethod,
        }),
      });
      const data = await res.json();
      if (!res.ok) {
        setError(data.error ?? "Could not place order.");
        setPlacing(false);
        return;
      }
      clearCart();
      router.push("/checkout/success");
    } catch (e) {
      setError("Network error placing order.");
      setPlacing(false);
    }
  }

  if (items.length === 0) {
    return (
      <main className="mx-auto max-w-xl px-6 py-24 text-center">
        <p className="text-neutral-500">Your cart is empty — add products before checking out.</p>
      </main>
    );
  }

  return (
    <main className="mx-auto max-w-6xl px-6 py-12">
      <h1 className="mb-8 font-display text-3xl font-semibold">Checkout</h1>
      <div className="grid gap-10 lg:grid-cols-3">
        <div className="space-y-8 lg:col-span-2">
          <section>
            <h2 className="mb-4 font-display text-lg font-semibold">Shipping Address</h2>
            <div className="grid gap-4 sm:grid-cols-2">
              <input value={name} onChange={(e) => setName(e.target.value)} placeholder="Full Name" className="rounded-lg border border-neutral-200 px-4 py-3 text-sm sm:col-span-2" />
              <input value={line1} onChange={(e) => setLine1(e.target.value)} placeholder="Street Address" className="rounded-lg border border-neutral-200 px-4 py-3 text-sm sm:col-span-2" />
              <input value={city} onChange={(e) => setCity(e.target.value)} placeholder="City" className="rounded-lg border border-neutral-200 px-4 py-3 text-sm" />
              <input value={phone} onChange={(e) => setPhone(e.target.value)} placeholder="Phone Number" className="rounded-lg border border-neutral-200 px-4 py-3 text-sm" />
            </div>
            <textarea value={notes} onChange={(e) => setNotes(e.target.value)} placeholder="Order notes (optional)" className="mt-4 w-full rounded-lg border border-neutral-200 px-4 py-3 text-sm" rows={3} />
          </section>

          <section>
            <h2 className="mb-4 font-display text-lg font-semibold">Payment Method</h2>
            <div className="grid grid-cols-2 gap-3 sm:grid-cols-4">
              {([
                { id: "cod", label: "Cash on Delivery" },
                { id: "stripe", label: "Card / Apple / Google Pay" },
                { id: "paypal", label: "PayPal" },
                { id: "bank_transfer", label: "Bank Transfer" },
              ] as { id: PayMethod; label: string }[]).map((m) => (
                <button
                  key={m.id}
                  onClick={() => setPayMethod(m.id)}
                  className={`rounded-lg border px-3 py-3 text-xs font-semibold ${payMethod === m.id ? "border-ink bg-ink text-white" : "border-neutral-200"}`}
                >
                  {m.label}
                </button>
              ))}
            </div>

            {payMethod === "stripe" && (
              <div className="mt-4">
                <StripeCardForm amount={total} onSuccess={submitOrder} />
              </div>
            )}
            {payMethod === "paypal" && (
              <p className="mt-4 rounded-lg bg-haze p-4 text-sm text-neutral-600">
                PayPal Smart Buttons connect here once your PayPal Business client ID is added to <code>.env.local</code>.
              </p>
            )}
          </section>

          {error && <p className="text-sm text-red-600">{error}</p>}

          {payMethod !== "stripe" && (
            <Button onClick={submitOrder} disabled={placing} className="w-full sm:w-auto">
              {placing ? "Placing Order…" : "Place Order"}
            </Button>
          )}
        </div>

        <div className="h-fit rounded-xl2 border border-neutral-100 p-6">
          <h2 className="mb-4 font-display text-lg font-semibold">Order Summary</h2>
          <div className="space-y-2 text-sm">
            {items.map((l) => (
              <div key={`${l.productId}-${l.color}-${l.size}`} className="flex justify-between">
                <span>{l.name} × {l.quantity}</span>
                <span>{formatPrice(l.price * l.quantity)}</span>
              </div>
            ))}
            <div className="flex justify-between border-t border-neutral-100 pt-2"><span>Subtotal</span><span>{formatPrice(subtotal)}</span></div>
            <div className="flex justify-between"><span>Shipping</span><span>{formatPrice(shippingFee)}</span></div>
            <div className="flex justify-between"><span>Tax</span><span>{formatPrice(tax)}</span></div>
            <div className="flex justify-between text-base font-bold"><span>Total</span><span>{formatPrice(total)}</span></div>
          </div>
        </div>
      </div>
    </main>
  );
}
