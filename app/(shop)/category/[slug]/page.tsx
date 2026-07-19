import { notFound } from "next/navigation";
import { categories } from "@/data/categories";
import { getProductsByCategory } from "@/data/products";
import { Filters } from "@/components/shop/Filters";
import { ProductCard } from "@/components/product/ProductCard";
import type { Metadata } from "next";

export function generateStaticParams() {
  return categories.map((c) => ({ slug: c.slug }));
}

export function generateMetadata({ params }: { params: { slug: string } }): Metadata {
  const cat = categories.find((c) => c.slug === params.slug);
  return { title: cat ? cat.name : "Category" };
}

export default function CategoryPage({ params }: { params: { slug: string } }) {
  const category = categories.find((c) => c.slug === params.slug);
  if (!category) notFound();

  const items = getProductsByCategory(category.slug);

  return (
    <main className="mx-auto max-w-7xl px-6 py-12">
      <h1 className="mb-2 font-display text-3xl font-semibold">{category.name}</h1>
      <p className="mb-8 text-sm text-neutral-500">{items.length} products</p>
      <div className="flex flex-col gap-10 md:flex-row">
        <Filters activeCategory={category.slug} />
        <div className="flex-1">
          {items.length === 0 ? (
            <p className="py-20 text-center text-neutral-500">No products in this category yet.</p>
          ) : (
            <div className="grid grid-cols-2 gap-5 sm:grid-cols-3 lg:grid-cols-4">
              {items.map((p) => <ProductCard key={p.id} product={p} />)}
            </div>
          )}
        </div>
      </div>
    </main>
  );
}
