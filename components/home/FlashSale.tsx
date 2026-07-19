import { getProductsByTag } from "@/data/products";
import { ProductCard } from "@/components/product/ProductCard";
import { FlashSaleTimer } from "@/components/home/FlashSaleTimer";

export function FlashSale() {
  const items = getProductsByTag("flash-sale", 4);
  if (items.length === 0) return null;
  return (
    <section className="bg-haze py-16">
      <div className="mx-auto max-w-7xl px-6">
        <div className="mb-8 flex flex-wrap items-center justify-between gap-4">
          <div>
            <span className="text-xs font-bold uppercase tracking-[0.25em] text-gold-dark">Limited Time</span>
            <h2 className="mt-2 font-display text-3xl font-semibold">Flash Sale</h2>
          </div>
          <FlashSaleTimer />
        </div>
        <div className="grid grid-cols-2 gap-5 sm:grid-cols-3 lg:grid-cols-4">
          {items.map((p) => (
            <ProductCard key={p.id} product={p} />
          ))}
        </div>
      </div>
    </section>
  );
}
