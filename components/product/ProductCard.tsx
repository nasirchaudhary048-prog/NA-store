"use client";

import Image from "next/image";
import Link from "next/link";
import { Heart, ShoppingBag } from "lucide-react";
import { Product } from "@/types";
import { RatingStars } from "@/components/ui/RatingStars";
import { PriceTag } from "@/components/ui/PriceTag";
import { useCart } from "@/context/CartContext";
import { useWishlist } from "@/context/WishlistContext";
import clsx from "clsx";

const TAG_LABELS: Record<string, string> = {
  "best-seller": "Best Seller",
  "new-arrival": "New",
  "flash-sale": "Flash Sale",
  trending: "Trending",
  "featured-brand": "Featured",
  recommended: "Recommended",
};

export function ProductCard({ product }: { product: Product }) {
  const { addItem } = useCart();
  const { toggle, has } = useWishlist();
  const wished = has(product.id);
  const primaryTag = product.tags[0];

  return (
    <div className="group relative flex flex-col overflow-hidden rounded-xl2 border border-neutral-100 bg-white shadow-premium transition-transform duration-300 hover:-translate-y-1">
      <Link href={`/product/${product.slug}`} className="relative block aspect-[4/5] overflow-hidden bg-haze">
        <Image
          src={product.images[0]}
          alt={product.name}
          fill
          loading="lazy"
          sizes="(max-width: 768px) 50vw, 25vw"
          className="object-cover transition-transform duration-500 group-hover:scale-105"
        />
        {primaryTag && (
          <span className="absolute left-3 top-3 rounded-full bg-ink px-3 py-1 text-[10px] font-bold uppercase tracking-wide text-gold">
            {TAG_LABELS[primaryTag] ?? primaryTag}
          </span>
        )}
      </Link>
      <button
        onClick={() => toggle(product.id)}
        aria-label="Toggle wishlist"
        className={clsx(
          "absolute right-3 top-3 flex h-9 w-9 items-center justify-center rounded-full bg-white/90 text-ink transition-colors",
          wished && "bg-ink text-gold"
        )}
      >
        <Heart size={16} fill={wished ? "currentColor" : "none"} />
      </button>

      <div className="flex flex-1 flex-col gap-2 p-4">
        <span className="text-[11px] font-semibold uppercase tracking-wide text-gold-dark">{product.brand}</span>
        <Link href={`/product/${product.slug}`}>
          <h3 className="font-display text-base font-medium text-ink line-clamp-1">{product.name}</h3>
        </Link>
        <RatingStars rating={product.rating} reviewCount={product.reviewCount} />
        <div className="mt-auto flex items-center justify-between pt-2">
          <PriceTag price={product.price} compareAtPrice={product.compareAtPrice} currency={product.currency} />
          <button
            onClick={() =>
              addItem({
                productId: product.id,
                name: product.name,
                slug: product.slug,
                image: product.images[0],
                price: product.price,
                quantity: 1,
              })
            }
            aria-label="Add to cart"
            className="flex h-10 w-10 items-center justify-center rounded-full bg-ink text-gold transition-colors hover:bg-gold hover:text-ink"
          >
            <ShoppingBag size={16} />
          </button>
        </div>
      </div>
    </div>
  );
}
