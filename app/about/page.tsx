export const metadata = { title: "About Us" };
export default function AboutPage() {
  return (
    <main className="mx-auto max-w-3xl px-6 py-16">
      <h1 className="font-display text-3xl font-semibold">About N.A Store</h1>
      <p className="mt-4 text-neutral-600">
        N.A Store was built on one idea: everything you need should be in one trustworthy place — at a fair price,
        with fast delivery and real customer support behind it.
      </p>
      <p className="mt-4 text-neutral-600">
        From electronics to fashion, beauty to home essentials, every category on N.A Store is curated for quality
        and value, backed by secure payments and a straightforward returns process.
      </p>
    </main>
  );
}
