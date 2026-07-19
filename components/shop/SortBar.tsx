"use client";

import { useRouter, useSearchParams, usePathname } from "next/navigation";

export function SortBar({ resultCount }: { resultCount: number }) {
  const router = useRouter();
  const pathname = usePathname();
  const params = useSearchParams();

  function onSortChange(value: string) {
    const next = new URLSearchParams(params.toString());
    if (value) next.set("sort", value);
    else next.delete("sort");
    router.push(`${pathname}?${next.toString()}`);
  }

  return (
    <div className="mb-6 flex items-center justify-between border-b border-neutral-100 pb-4">
      <p className="text-sm text-neutral-500">{resultCount} products</p>
      <select
        defaultValue={params.get("sort") ?? ""}
        onChange={(e) => onSortChange(e.target.value)}
        className="rounded-full border border-neutral-200 px-4 py-2 text-sm"
      >
        <option value="">Sort: Featured</option>
        <option value="price-asc">Price: Low to High</option>
        <option value="price-desc">Price: High to Low</option>
        <option value="rating">Highest Rated</option>
        <option value="newest">Newest</option>
      </select>
    </div>
  );
}
