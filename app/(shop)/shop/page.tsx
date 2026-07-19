import { products } from "@/data/products";
import { Filters } from "@/components/shop/Filters";
import { SortBar } from "@/components/shop/SortBar";
import { ProductCard } from "@/components/product/ProductCard";
import type { Metadata } from "next";

export const metadata: Metadata = { title: "Shop All Products" };

interface ShopPageProps {
  searchParams: {
    q?: string;
    tag?: string;
    category?: string;
    minPrice?: string;
    maxPrice?: string;
    minRating?: string;
    inStock?: string;
    sort?: string;
  };
}

export default function ShopPage({ searchParams }: ShopPageProps) {
  let list = [...products];

  if (searchParams.q) {
    const q = searchParams.q.toLowerCase();
    list = list.filter((p) => p.name.toLowerCase().includes(q) || p.description.toLowerCase().includes(q));
  }
  if (searchParams.tag) list = list.filter((p) => p.tags.includes(searchParams.tag!));
  if (searchParams.category) list = list.filter((p) => p.category === searchParams.category);
  if (searchParams.minPrice) list = list.filter((p) => p.price >= Number(searchParams.minPrice));
  if (searchParams.maxPrice) list = list.filter((p) => p.price <= Number(searchParams.maxPrice));
  if (searchParams.minRating) list = list.filter((p) => p.rating >= Number(searchParams.minRating));
  if (searchParams.inStock) list = list.filter((p) => p.stock > 0);

  switch (searchParams.sort) {
    case "price-asc": list.sort((a, b) => a.price - b.price); break;
    case "price-desc": list.sort((a, b) => b.price - a.price); break;
    case "rating": list.sort((a, b) => b.rating - a.rating); break;
    case "newest": list.reverse(); break;
  }

  return (
    <main className="mx-auto max-w-7xl px-6 py-12">
      <h1 className="mb-8 font-display text-3xl font-semibold">Shop All Products</h1>
      <div className="flex flex-col gap-10 md:flex-row">
        <Filters />
        <div className="flex-1">
          <SortBar resultCount={list.length} />
          {list.length === 0 ? (
            <p className="py-20 text-center text-neutral-500">No products match these filters.</p>
          ) : (
            <div className="grid grid-cols-2 gap-5 sm:grid-cols-3 lg:grid-cols-4">
              {list.map((p) => <ProductCard key={p.id} product={p} />)}
            </div>
          )}
        </div>
      </div>
    </main>
  );
}
