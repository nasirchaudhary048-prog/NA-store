export const metadata = { title: "Terms & Conditions" };
export default function TermsPage() {
  return (
    <main className="mx-auto max-w-3xl px-6 py-16 text-neutral-600">
      <h1 className="font-display text-3xl font-semibold text-ink">Terms &amp; Conditions</h1>
      <p className="mt-6">By using N.A Store, you agree to purchase items at the price listed at checkout, subject to availability.</p>
      <h2 className="mt-8 font-display text-xl font-semibold text-ink">Orders &amp; Payment</h2>
      <p className="mt-2">All payments are processed securely. Orders are confirmed once payment is verified or, for Cash on Delivery, once dispatched.</p>
      <h2 className="mt-8 font-display text-xl font-semibold text-ink">Liability</h2>
      <p className="mt-2">N.A Store is not liable for delays caused by courier partners, customs, or events beyond our control.</p>
    </main>
  );
}
