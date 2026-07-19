export const metadata = { title: "Careers" };
const OPENINGS = [
  { title: "Frontend Engineer (Next.js)", loc: "Remote / Lahore" },
  { title: "Warehouse Associate", loc: "Lahore" },
  { title: "Customer Support Specialist", loc: "Remote" },
];
export default function CareersPage() {
  return (
    <main className="mx-auto max-w-3xl px-6 py-16">
      <h1 className="font-display text-3xl font-semibold">Careers at N.A Store</h1>
      <p className="mt-4 text-neutral-600">We're building the most trustworthy multi-category store in the region — join us.</p>
      <div className="mt-8 space-y-4">
        {OPENINGS.map((o) => (
          <div key={o.title} className="rounded-xl2 border border-neutral-100 p-5">
            <h3 className="font-display text-lg font-semibold">{o.title}</h3>
            <p className="text-sm text-neutral-500">{o.loc}</p>
          </div>
        ))}
      </div>
    </main>
  );
}
