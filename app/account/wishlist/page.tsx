"use client";

import { useWishlist } from "@/context/WishlistContext";
import { products } from "@/data/products";
import { ProductCard } from "@/components/product/ProductCard";

export default function WishlistPage() {
  const { ids } = useWishlist();
  const items = products.filter((p) => ids.includes(p.id));

  return (
    <main className="mx-auto max-w-6xl px-6 py-16">
      <h1 className="mb-8 font-display text-3xl font-semibold">Wishlist</h1>
      {items.length === 0 ? (
        <p className="text-sm text-neutral-500">Nothing saved yet — tap the heart icon on any product.</p>
      ) : (
        <div className="grid grid-cols-2 gap-5 sm:grid-cols-3 lg:grid-cols-4">
          {items.map((p) => <ProductCard key={p.id} product={p} />)}
        </div>
      )}
    </main>
  );
}
