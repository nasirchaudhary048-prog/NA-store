"use client";

import { useState } from "react";
import { ChevronDown } from "lucide-react";

const FAQS = [
  { q: "How long does delivery take?", a: "Standard delivery takes 2–5 business days depending on your city. Express options are available at checkout." },
  { q: "What is your return policy?", a: "Most items can be returned within 14 days of delivery, provided they're unused and in original packaging." },
  { q: "Which payment methods are supported?", a: "Stripe, PayPal, Visa/Mastercard, Apple Pay, Google Pay, Cash on Delivery, and Bank Transfer." },
  { q: "Can I track my order?", a: "Yes — once shipped, you'll get a tracking link by email/SMS and can also track it from your account dashboard." },
];

export function FAQSection() {
  const [open, setOpen] = useState<number | null>(0);
  return (
    <section className="mx-auto max-w-3xl px-6 py-16">
      <div className="mb-8 text-center">
        <span className="text-xs font-bold uppercase tracking-[0.25em] text-gold-dark">Support</span>
        <h2 className="mt-2 font-display text-3xl font-semibold">Frequently Asked Questions</h2>
      </div>
      <div className="divide-y divide-neutral-200">
        {FAQS.map((f, i) => (
          <div key={f.q}>
            <button
              onClick={() => setOpen(open === i ? null : i)}
              className="flex w-full items-center justify-between py-5 text-left font-semibold"
            >
              {f.q}
              <ChevronDown size={18} className={`transition-transform ${open === i ? "rotate-180" : ""}`} />
            </button>
            {open === i && <p className="pb-5 text-sm text-neutral-600">{f.a}</p>}
          </div>
        ))}
      </div>
    </section>
  );
}
