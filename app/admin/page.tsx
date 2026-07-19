import { products } from "@/data/products";

export default function AdminDashboardPage() {
  const totalProducts = products.length;
  const lowStock = products.filter((p) => p.stock < 20).length;
  const avgRating = (products.reduce((s, p) => s + p.rating, 0) / products.length).toFixed(1);

  const cards = [
    { label: "Total Products", value: totalProducts },
    { label: "Low Stock Alerts", value: lowStock },
    { label: "Avg. Rating", value: avgRating },
    { label: "Orders Today", value: process.env.MONGODB_URI ? "—" : "Demo mode" },
  ];

  return (
    <div>
      <h1 className="mb-2 font-display text-2xl font-semibold">Dashboard</h1>
      <p className="mb-8 text-sm text-neutral-500">
        {process.env.MONGODB_URI ? "Connected to live database." : "Running on mock data — connect MONGODB_URI for live analytics, orders, and inventory."}
      </p>
      <div className="grid gap-4 sm:grid-cols-2 lg:grid-cols-4">
        {cards.map((c) => (
          <div key={c.label} className="rounded-xl2 border border-neutral-100 p-6">
            <p className="text-xs font-semibold uppercase tracking-wide text-neutral-400">{c.label}</p>
            <p className="mt-2 font-display text-3xl font-semibold">{c.value}</p>
          </div>
        ))}
      </div>
    </div>
  );
}
