import Link from "next/link";
import { categories } from "@/data/categories";

const PRICE_BANDS = [
  { label: "Under Rs. 2,000", min: 0, max: 2000 },
  { label: "Rs. 2,000 – 10,000", min: 2000, max: 10000 },
  { label: "Rs. 10,000 – 50,000", min: 10000, max: 50000 },
  { label: "Above Rs. 50,000", min: 50000, max: 999999 },
];

export function Filters({ activeCategory }: { activeCategory?: string }) {
  return (
    <aside className="w-full flex-shrink-0 space-y-8 md:w-64">
      <div>
        <h4 className="mb-3 font-display text-sm font-bold uppercase tracking-wide">Category</h4>
        <ul className="space-y-2 text-sm">
          <li>
            <Link href="/shop" className={`hover:text-gold-dark ${!activeCategory ? "font-bold text-gold-dark" : "text-neutral-600"}`}>All Categories</Link>
          </li>
          {categories.map((c) => (
            <li key={c.id}>
              <Link href={`/category/${c.slug}`} className={`hover:text-gold-dark ${activeCategory === c.slug ? "font-bold text-gold-dark" : "text-neutral-600"}`}>
                {c.name}
              </Link>
            </li>
          ))}
        </ul>
      </div>
      <div>
        <h4 className="mb-3 font-display text-sm font-bold uppercase tracking-wide">Price</h4>
        <ul className="space-y-2 text-sm text-neutral-600">
          {PRICE_BANDS.map((b) => (
            <li key={b.label}>
              <Link href={`/shop?minPrice=${b.min}&maxPrice=${b.max}`} className="hover:text-gold-dark">{b.label}</Link>
            </li>
          ))}
        </ul>
      </div>
      <div>
        <h4 className="mb-3 font-display text-sm font-bold uppercase tracking-wide">Rating</h4>
        <ul className="space-y-2 text-sm text-neutral-600">
          {[4, 3, 2].map((r) => (
            <li key={r}><Link href={`/shop?minRating=${r}`} className="hover:text-gold-dark">{r}★ &amp; above</Link></li>
          ))}
        </ul>
      </div>
      <div>
        <h4 className="mb-3 font-display text-sm font-bold uppercase tracking-wide">Availability</h4>
        <ul className="space-y-2 text-sm text-neutral-600">
          <li><Link href="/shop?inStock=1" className="hover:text-gold-dark">In Stock Only</Link></li>
        </ul>
      </div>
    </aside>
  );
}
