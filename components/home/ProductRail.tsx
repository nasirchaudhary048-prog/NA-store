import Link from "next/link";
import { Product } from "@/types";
import { ProductCard } from "@/components/product/ProductCard";

export function ProductRail({
  title,
  eyebrow,
  products,
  viewAllHref,
}: {
  title: string;
  eyebrow: string;
  products: Product[];
  viewAllHref?: string;
}) {
  if (products.length === 0) return null;
  return (
    <section className="mx-auto max-w-7xl px-6 py-16">
      <div className="mb-8 flex items-end justify-between">
        <div>
          <span className="text-xs font-bold uppercase tracking-[0.25em] text-gold-dark">{eyebrow}</span>
          <h2 className="mt-2 font-display text-3xl font-semibold">{title}</h2>
        </div>
        {viewAllHref && (
          <Link href={viewAllHref} className="text-sm font-semibold text-ink underline decoration-gold decoration-2 underline-offset-4">
            View All
          </Link>
        )}
      </div>
      <div className="grid grid-cols-2 gap-5 sm:grid-cols-3 lg:grid-cols-4">
        {products.map((p) => (
          <ProductCard key={p.id} product={p} />
        ))}
      </div>
    </section>
  );
}
