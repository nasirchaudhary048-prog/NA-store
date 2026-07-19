"use client";

import { useState } from "react";
import { Button } from "@/components/ui/Button";

export function Newsletter() {
  const [status, setStatus] = useState<string | null>(null);

  function handleSubmit(e: React.FormEvent<HTMLFormElement>) {
    e.preventDefault();
    setStatus("Subscribed! Watch your inbox for offers.");
    e.currentTarget.reset();
  }

  return (
    <section className="bg-ink py-16 text-white">
      <div className="mx-auto max-w-3xl px-6 text-center">
        <h2 className="font-display text-3xl font-semibold">Never Miss a Deal</h2>
        <p className="mt-3 text-neutral-300">Subscribe for flash sales, new arrivals, and exclusive member offers.</p>
        <form onSubmit={handleSubmit} className="mx-auto mt-8 flex max-w-md gap-3">
          <input
            type="email"
            required
            placeholder="you@email.com"
            className="w-full rounded-full border border-white/20 bg-white/5 px-5 py-3 text-sm text-white placeholder:text-neutral-400 focus:border-gold focus:outline-none"
          />
          <Button type="submit">Subscribe</Button>
        </form>
        {status && <p className="mt-3 text-sm text-gold">{status}</p>}
      </div>
    </section>
  );
}
