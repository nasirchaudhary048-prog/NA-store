import { RatingStars } from "@/components/ui/RatingStars";

const REVIEWS = [
  { name: "Hassan M.", text: "Ordered a laptop and it arrived a day early, perfectly packed. N.A Store is now my default for electronics." },
  { name: "Sana T.", text: "The return process was so easy when a size didn't fit. Genuinely trustworthy customer service." },
  { name: "Usman A.", text: "Prices beat every marketplace I checked, and the app itself feels premium — not cluttered like others." },
];

export function Testimonials() {
  return (
    <section className="mx-auto max-w-7xl px-6 py-16">
      <div className="mb-10 text-center">
        <span className="text-xs font-bold uppercase tracking-[0.25em] text-gold-dark">Trusted by Thousands</span>
        <h2 className="mt-2 font-display text-3xl font-semibold">What Customers Say</h2>
      </div>
      <div className="grid gap-6 md:grid-cols-3">
        {REVIEWS.map((r) => (
          <div key={r.name} className="rounded-xl2 border border-neutral-100 bg-white p-6 shadow-premium">
            <RatingStars rating={5} />
            <p className="mt-4 text-sm text-neutral-600">&ldquo;{r.text}&rdquo;</p>
            <div className="mt-5 flex items-center gap-3">
              <div className="flex h-10 w-10 items-center justify-center rounded-full bg-haze font-display font-semibold text-gold-dark">
                {r.name.charAt(0)}
              </div>
              <span className="text-sm font-semibold">{r.name}</span>
            </div>
          </div>
        ))}
      </div>
    </section>
  );
}
