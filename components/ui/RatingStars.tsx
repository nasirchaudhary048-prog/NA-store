import { Star } from "lucide-react";

export function RatingStars({ rating, reviewCount }: { rating: number; reviewCount?: number }) {
  return (
    <div className="flex items-center gap-1 text-gold-dark" aria-label={`Rated ${rating} out of 5`}>
      {[1, 2, 3, 4, 5].map((i) => (
        <Star key={i} size={14} fill={i <= Math.round(rating) ? "currentColor" : "none"} strokeWidth={1.5} />
      ))}
      {reviewCount !== undefined && <span className="ml-1 text-xs text-neutral-500">({reviewCount})</span>}
    </div>
  );
}
