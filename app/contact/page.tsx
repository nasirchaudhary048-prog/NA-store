"use client";
import { useState } from "react";
import { Button } from "@/components/ui/Button";

export default function ContactPage() {
  const [sent, setSent] = useState(false);
  return (
    <main className="mx-auto max-w-xl px-6 py-16">
      <h1 className="font-display text-3xl font-semibold">Contact Us</h1>
      <p className="mt-2 text-sm text-neutral-500">We usually respond within 24 hours.</p>
      <form onSubmit={(e) => { e.preventDefault(); setSent(true); }} className="mt-8 space-y-4">
        <input required placeholder="Full Name" className="w-full rounded-lg border border-neutral-200 px-4 py-3 text-sm" />
        <input required type="email" placeholder="Email Address" className="w-full rounded-lg border border-neutral-200 px-4 py-3 text-sm" />
        <textarea required placeholder="Message" rows={5} className="w-full rounded-lg border border-neutral-200 px-4 py-3 text-sm" />
        <Button type="submit" className="w-full">Send Message</Button>
        {sent && <p className="text-sm text-gold-dark">Thank you — we'll be in touch shortly.</p>}
      </form>
    </main>
  );
}
