"use client";

import Link from "next/link";
import { useState } from "react";
import { Search, Heart, ShoppingBag, User, Menu, X } from "lucide-react";
import { categories } from "@/data/categories";
import { useCart } from "@/context/CartContext";
import { useWishlist } from "@/context/WishlistContext";
import { CartDrawer } from "@/components/cart/CartDrawer";

export function Header() {
  const [mobileOpen, setMobileOpen] = useState(false);
  const [cartOpen, setCartOpen] = useState(false);
  const { count } = useCart();
  const { ids } = useWishlist();

  return (
    <header className="sticky top-0 z-50 border-b border-neutral-100 bg-white/90 backdrop-blur">
      <div className="mx-auto flex max-w-7xl items-center justify-between gap-6 px-6 py-4">
        <Link href="/" className="flex items-center gap-2 font-display text-xl font-bold">
          <span className="flex h-10 w-10 items-center justify-center rounded-full bg-ink text-gold">N.A</span>
          <span className="hidden sm:inline">
            Store<span className="block text-[10px] font-medium uppercase tracking-[0.2em] text-gold-dark">Everything, One Store</span>
          </span>
        </Link>

        <nav className="hidden items-center gap-1 lg:flex">
          <Link href="/" className="rounded-full px-4 py-2 text-sm font-semibold hover:bg-haze">Home</Link>
          <div className="group relative">
            <Link href="/shop" className="rounded-full px-4 py-2 text-sm font-semibold hover:bg-haze">Shop ▾</Link>
            <div className="absolute left-1/2 top-full hidden w-[560px] -translate-x-1/2 grid-cols-3 gap-1 rounded-2xl border border-neutral-100 bg-white p-5 shadow-premium group-hover:grid">
              {categories.map((c) => (
                <Link key={c.id} href={`/category/${c.slug}`} className="rounded-lg px-3 py-2 text-sm font-medium text-neutral-600 hover:bg-haze hover:text-gold-dark">
                  {c.name}
                </Link>
              ))}
            </div>
          </div>
          <Link href="/shop?tag=flash-sale" className="rounded-full px-4 py-2 text-sm font-semibold hover:bg-haze">Flash Sale</Link>
          <Link href="/about" className="rounded-full px-4 py-2 text-sm font-semibold hover:bg-haze">About</Link>
          <Link href="/contact" className="rounded-full px-4 py-2 text-sm font-semibold hover:bg-haze">Contact</Link>
        </nav>

        <div className="flex items-center gap-2">
          <form action="/shop" className="hidden items-center gap-2 rounded-full bg-haze px-4 py-2 md:flex">
            <Search size={16} className="text-neutral-500" />
            <input name="q" placeholder="Search products..." className="w-40 bg-transparent text-sm outline-none placeholder:text-neutral-400" />
          </form>
          <Link href="/account/wishlist" className="relative flex h-10 w-10 items-center justify-center rounded-full hover:bg-haze" aria-label="Wishlist">
            <Heart size={18} />
            {ids.length > 0 && <span className="absolute -right-0.5 -top-0.5 flex h-4 w-4 items-center justify-center rounded-full bg-ink text-[10px] font-bold text-gold">{ids.length}</span>}
          </Link>
          <button onClick={() => setCartOpen(true)} className="relative flex h-10 w-10 items-center justify-center rounded-full hover:bg-haze" aria-label="Cart">
            <ShoppingBag size={18} />
            {count > 0 && <span className="absolute -right-0.5 -top-0.5 flex h-4 w-4 items-center justify-center rounded-full bg-ink text-[10px] font-bold text-gold">{count}</span>}
          </button>
          <Link href="/account" className="hidden h-10 w-10 items-center justify-center rounded-full hover:bg-haze sm:flex" aria-label="Account">
            <User size={18} />
          </Link>
          <button className="flex h-10 w-10 items-center justify-center rounded-full hover:bg-haze lg:hidden" onClick={() => setMobileOpen(true)} aria-label="Open menu">
            <Menu size={20} />
          </button>
        </div>
      </div>

      {/* Mobile drawer nav */}
      {mobileOpen && (
        <div className="fixed inset-0 z-50 flex justify-end bg-black/40" onClick={() => setMobileOpen(false)}>
          <div className="h-full w-80 max-w-[85vw] overflow-y-auto bg-white p-6" onClick={(e) => e.stopPropagation()}>
            <button onClick={() => setMobileOpen(false)} aria-label="Close menu" className="mb-6"><X size={22} /></button>
            <nav className="flex flex-col gap-1">
              <Link href="/" className="rounded-lg px-3 py-3 font-semibold hover:bg-haze" onClick={() => setMobileOpen(false)}>Home</Link>
              <Link href="/shop" className="rounded-lg px-3 py-3 font-semibold hover:bg-haze" onClick={() => setMobileOpen(false)}>Shop</Link>
              {categories.map((c) => (
                <Link key={c.id} href={`/category/${c.slug}`} className="rounded-lg px-3 py-2 text-sm text-neutral-600 hover:bg-haze" onClick={() => setMobileOpen(false)}>
                  {c.name}
                </Link>
              ))}
              <Link href="/about" className="mt-2 rounded-lg px-3 py-3 font-semibold hover:bg-haze" onClick={() => setMobileOpen(false)}>About</Link>
              <Link href="/contact" className="rounded-lg px-3 py-3 font-semibold hover:bg-haze" onClick={() => setMobileOpen(false)}>Contact</Link>
            </nav>
          </div>
        </div>
      )}

      <CartDrawer open={cartOpen} onClose={() => setCartOpen(false)} />
    </header>
  );
}
