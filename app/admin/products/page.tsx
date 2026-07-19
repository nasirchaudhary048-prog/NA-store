import { products } from "@/data/products";
import { formatPrice } from "@/components/ui/PriceTag";

export default function AdminProductsPage() {
  return (
    <div>
      <div className="mb-6 flex items-center justify-between">
        <h1 className="font-display text-2xl font-semibold">Products</h1>
        <button className="rounded-full bg-ink px-5 py-2 text-sm font-semibold text-gold" disabled title="Wire to POST /api/products once MONGODB_URI is set">
          + Add Product
        </button>
      </div>
      <div className="overflow-x-auto rounded-xl2 border border-neutral-100">
        <table className="w-full text-left text-sm">
          <thead className="bg-haze text-xs uppercase text-neutral-500">
            <tr>
              <th className="px-4 py-3">Name</th>
              <th className="px-4 py-3">Category</th>
              <th className="px-4 py-3">Price</th>
              <th className="px-4 py-3">Stock</th>
              <th className="px-4 py-3">Rating</th>
            </tr>
          </thead>
          <tbody className="divide-y divide-neutral-100">
            {products.map((p) => (
              <tr key={p.id}>
                <td className="px-4 py-3 font-medium">{p.name}</td>
                <td className="px-4 py-3 capitalize text-neutral-500">{p.category.replace(/-/g, " ")}</td>
                <td className="px-4 py-3">{formatPrice(p.price)}</td>
                <td className="px-4 py-3">
                  <span className={p.stock < 20 ? "text-red-600 font-semibold" : ""}>{p.stock}</span>
                </td>
                <td className="px-4 py-3">{p.rating.toFixed(1)}</td>
              </tr>
            ))}
          </tbody>
        </table>
      </div>
      <p className="mt-4 text-xs text-neutral-400">
        This table reads the bundled mock catalog. Once <code>MONGODB_URI</code> is set, point this page at{" "}
        <code>GET /api/products</code> and wire the Add/Edit/Delete actions to the corresponding API routes.
      </p>
    </div>
  );
}
