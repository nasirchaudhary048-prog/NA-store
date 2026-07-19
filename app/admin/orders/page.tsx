"use client";

import { useEffect, useState } from "react";
import { formatPrice } from "@/components/ui/PriceTag";

interface AdminOrder {
  _id: string;
  shippingAddress: { name: string };
  total: number;
  orderStatus: string;
  paymentStatus: string;
  paymentMethod: string;
  createdAt: string;
}

export default function AdminOrdersPage() {
  const [orders, setOrders] = useState<AdminOrder[]>([]);
  const [loading, setLoading] = useState(true);

  useEffect(() => {
    fetch("/api/orders")
      .then((r) => r.json())
      .then((data) => setOrders(data.orders ?? []))
      .finally(() => setLoading(false));
  }, []);

  return (
    <div>
      <h1 className="mb-6 font-display text-2xl font-semibold">Orders</h1>
      {loading ? (
        <p className="text-sm text-neutral-500">Loading…</p>
      ) : orders.length === 0 ? (
        <p className="text-sm text-neutral-500">
          No orders yet. This view calls the same authenticated <code>/api/orders</code> route as the customer
          dashboard — in production, give this page an admin-only "all orders" endpoint instead of a per-user one.
        </p>
      ) : (
        <div className="overflow-x-auto rounded-xl2 border border-neutral-100">
          <table className="w-full text-left text-sm">
            <thead className="bg-haze text-xs uppercase text-neutral-500">
              <tr>
                <th className="px-4 py-3">Order</th>
                <th className="px-4 py-3">Customer</th>
                <th className="px-4 py-3">Total</th>
                <th className="px-4 py-3">Payment</th>
                <th className="px-4 py-3">Status</th>
              </tr>
            </thead>
            <tbody className="divide-y divide-neutral-100">
              {orders.map((o) => (
                <tr key={o._id}>
                  <td className="px-4 py-3 font-medium">#{o._id.slice(-6).toUpperCase()}</td>
                  <td className="px-4 py-3">{o.shippingAddress?.name}</td>
                  <td className="px-4 py-3">{formatPrice(o.total)}</td>
                  <td className="px-4 py-3 capitalize">{o.paymentMethod.replace("_", " ")} · {o.paymentStatus}</td>
                  <td className="px-4 py-3 capitalize">{o.orderStatus.replace(/_/g, " ")}</td>
                </tr>
              ))}
            </tbody>
          </table>
        </div>
      )}
    </div>
  );
}
