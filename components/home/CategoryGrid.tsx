import Link from "next/link";
import Image from "next/image";
import { categories } from "@/data/categories";

export function CategoryGrid() {
  return (
    <section className="mx-auto max-w-7xl px-6 py-20">
      <div className="mb-10 flex items-end justify-between">
        <div>
          <span className="text-xs font-bold uppercase tracking-[0.25em] text-gold-dark">Browse</span>
          <h2 className="mt-2 font-display text-3xl font-semibold">Featured Categories</h2>
        </div>
        <Link href="/shop" className="text-sm font-semibold text-ink underline decoration-gold decoration-2 underline-offset-4">
          View All
        </Link>
      </div>
      <div className="grid grid-cols-2 gap-4 sm:grid-cols-3 md:grid-cols-5">
        {categories.slice(0, 10).map((cat) => (
          <Link
            key={cat.id}
            href={`/category/${cat.slug}`}
            className="group relative aspect-square overflow-hidden rounded-xl2 shadow-premium"
          >
            <Image
              src={cat.image}
              alt={cat.name}
              fill
              loading="lazy"
              sizes="20vw"
              className="object-cover transition-transform duration-500 group-hover:scale-110"
            />
            <div className="absolute inset-0 bg-gradient-to-t from-black/70 via-black/10 to-transparent" />
            <span className="absolute bottom-3 left-3 font-display text-sm font-semibold text-white md:text-base">
              {cat.name}
            </span>
          </Link>
        ))}
      </div>
    </section>
  );
}
