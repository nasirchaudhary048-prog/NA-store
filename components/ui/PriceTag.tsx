export function formatPrice(amount: number, currency = "PKR") {
  return `${currency === "PKR" ? "Rs. " : ""}${amount.toLocaleString()}`;
}

export function PriceTag({ price, compareAtPrice, currency = "PKR" }: { price: number; compareAtPrice?: number; currency?: string }) {
  const discount = compareAtPrice ? Math.round(((compareAtPrice - price) / compareAtPrice) * 100) : 0;
  return (
    <div className="flex items-center gap-2">
      <span className="font-display text-lg font-semibold text-ink">{formatPrice(price, currency)}</span>
      {compareAtPrice && (
        <>
          <span className="text-sm text-neutral-400 line-through">{formatPrice(compareAtPrice, currency)}</span>
          <span className="rounded-full bg-red-50 px-2 py-0.5 text-xs font-bold text-red-600">-{discount}%</span>
        </>
      )}
    </div>
  );
}
