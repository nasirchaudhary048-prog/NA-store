"use client";

import { useRouter } from "next/navigation";
import { useState } from "react";
import { Heart, Share2, GitCompare } from "lucide-react";
import { Product } from "@/types";
import { PriceTag } from "@/components/ui/PriceTag";
import { RatingStars } from "@/components/ui/RatingStars";
import { Button } from "@/components/ui/Button";
import { useCart } from "@/context/CartContext";
import { useWishlist } from "@/context/WishlistContext";

export function BuyBox({ product }: { product: Product }) {
  const router = useRouter();
  const { addItem } = useCart();
  const { toggle, has } = useWishlist();
  const [color, setColor] = useState(product.colors?.[0]);
  const [size, setSize] = useState(product.sizes?.[0]);
  const [qty, setQty] = useState(1);
  const wished = has(product.id);

  function buildItem() {
    return {
      productId: product.id,
      name: product.name,
      slug: product.slug,
      image: product.images[0],
      price: product.price,
      color,
      size,
      quantity: qty,
    };
  }

  return (
    <div>
      <span className="text-xs font-bold uppercase tracking-wide text-gold-dark">{product.brand}</span>
      <h1 className="mt-1 font-display text-3xl font-semibold">{product.name}</h1>
      <div className="mt-2"><RatingStars rating={product.rating} reviewCount={product.reviewCount} /></div>
      <div className="mt-4"><PriceTag price={product.price} compareAtPrice={product.compareAtPrice} currency={product.currency} /></div>
      <p className="mt-4 text-sm text-neutral-600">{product.description}</p>

      {product.colors && product.colors.length > 0 && (
        <div className="mt-6">
          <p className="mb-2 text-xs font-bold uppercase tracking-wide">Color</p>
          <div className="flex gap-2">
            {product.colors.map((c) => (
              <button key={c} onClick={() => setColor(c)} className={`rounded-full border px-4 py-2 text-sm ${color === c ? "border-ink bg-ink text-white" : "border-neutral-200"}`}>
                {c}
              </button>
            ))}
          </div>
        </div>
      )}

      {product.sizes && product.sizes.length > 0 && (
        <div className="mt-4">
          <p className="mb-2 text-xs font-bold uppercase tracking-wide">Size</p>
          <div className="flex flex-wrap gap-2">
            {product.sizes.map((s) => (
              <button key={s} onClick={() => setSize(s)} className={`rounded-full border px-4 py-2 text-sm ${size === s ? "border-ink bg-ink text-white" : "border-neutral-200"}`}>
                {s}
              </button>
            ))}
          </div>
        </div>
      )}

      <div className="mt-6 flex items-center gap-3">
        <div className="flex items-center rounded-full border border-neutral-200">
          <button onClick={() => setQty((q) => Math.max(1, q - 1))} className="px-4 py-2">−</button>
          <span className="w-8 text-center">{qty}</span>
          <button onClick={() => setQty((q) => q + 1)} className="px-4 py-2">+</button>
        </div>
        <span className="text-xs text-neutral-400">{product.stock > 0 ? `${product.stock} in stock` : "Out of stock"}</span>
      </div>

      <div className="mt-6 flex flex-wrap gap-3">
        <Button variant="dark" disabled={product.stock === 0} onClick={() => addItem(buildItem())}>Add to Cart</Button>
        <Button
          disabled={product.stock === 0}
          onClick={() => {
            addItem(buildItem());
            router.push("/checkout");
          }}
        >
          Buy Now
        </Button>
        <button onClick={() => toggle(product.id)} className={`flex h-12 w-12 items-center justify-center rounded-full border ${wished ? "border-ink bg-ink text-gold" : "border-neutral-200"}`} aria-label="Wishlist">
          <Heart size={18} fill={wished ? "currentColor" : "none"} />
        </button>
        <button className="flex h-12 w-12 items-center justify-center rounded-full border border-neutral-200" aria-label="Compare">
          <GitCompare size={18} />
        </button>
        <button className="flex h-12 w-12 items-center justify-center rounded-full border border-neutral-200" aria-label="Share">
          <Share2 size={18} />
        </button>
      </div>

      <div className="mt-8 rounded-xl2 bg-haze p-4 text-sm text-neutral-600">
        <p><strong>Delivery estimate:</strong> 2–5 business days</p>
        <p className="mt-1"><strong>Returns:</strong> 14-day return policy</p>
      </div>
    </div>
  );
}
