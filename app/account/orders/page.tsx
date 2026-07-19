"use client";

import { useEffect, useState } from "react";
import { formatPrice } from "@/components/ui/PriceTag";

interface OrderRow {
  _id: string;
  items: { name: string; quantity: number }[];
  total: number;
  orderStatus: string;
  paymentStatus: string;
  createdAt: string;
}

const STATUS_STEPS = ["processing", "shipped", "out_for_delivery", "delivered"];

export default function OrdersPage() {
  const [orders, setOrders] = useState<OrderRow[]>([]);
  const [loading, setLoading] = useState(true);

  useEffect(() => {
    fetch("/api/orders")
      .then((r) => r.json())
      .then((data) => setOrders(data.orders ?? []))
      .finally(() => setLoading(false));
  }, []);

  return (
    <main className="mx-auto max-w-4xl px-6 py-16">
      <h1 className="mb-8 font-display text-3xl font-semibold">My Orders</h1>
      {loading ? (
        <p className="text-sm text-neutral-500">Loading orders…</p>
      ) : orders.length === 0 ? (
        <p className="text-sm text-neutral-500">
          No orders yet. Once <code>MONGODB_URI</code> is configured, real orders placed at checkout will appear here.
        </p>
      ) : (
        <div className="space-y-6">
          {orders.map((o) => (
            <div key={o._id} className="rounded-xl2 border border-neutral-100 p-6">
              <div className="flex flex-wrap items-center justify-between gap-2">
                <span className="text-sm font-semibold">Order #{o._id.slice(-6).toUpperCase()}</span>
                <span className="text-sm text-neutral-500">{new Date(o.createdAt).toLocaleDateString()}</span>
              </div>
              <p className="mt-2 text-sm text-neutral-600">{o.items.map((i) => `${i.name} ×${i.quantity}`).join(", ")}</p>
              <div className="mt-4 flex items-center gap-2">
                {STATUS_STEPS.map((s, i) => (
                  <div key={s} className={`h-1.5 flex-1 rounded-full ${STATUS_STEPS.indexOf(o.orderStatus) >= i ? "bg-gold-dark" : "bg-neutral-100"}`} />
                ))}
              </div>
              <div className="mt-2 flex justify-between text-xs text-neutral-500">
                <span className="capitalize">{o.orderStatus.replace(/_/g, " ")}</span>
                <span className="font-semibold text-ink">{formatPrice(o.total)}</span>
              </div>
            </div>
          ))}
        </div>
      )}
    </main>
  );
}
