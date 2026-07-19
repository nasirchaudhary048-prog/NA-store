"use client";

import { useState } from "react";
import { Button } from "@/components/ui/Button";

interface Address {
  id: string;
  label: string;
  line1: string;
  city: string;
  phone: string;
}

export default function AddressesPage() {
  const [addresses, setAddresses] = useState<Address[]>([]);
  const [form, setForm] = useState({ label: "Home", line1: "", city: "", phone: "" });

  function addAddress(e: React.FormEvent) {
    e.preventDefault();
    if (!form.line1 || !form.city || !form.phone) return;
    setAddresses((prev) => [...prev, { id: crypto.randomUUID(), ...form }]);
    setForm({ label: "Home", line1: "", city: "", phone: "" });
  }

  return (
    <main className="mx-auto max-w-3xl px-6 py-16">
      <h1 className="mb-8 font-display text-3xl font-semibold">Addresses</h1>
      <div className="space-y-4">
        {addresses.map((a) => (
          <div key={a.id} className="rounded-xl2 border border-neutral-100 p-5">
            <p className="text-sm font-semibold">{a.label}</p>
            <p className="text-sm text-neutral-500">{a.line1}, {a.city} — {a.phone}</p>
          </div>
        ))}
        {addresses.length === 0 && <p className="text-sm text-neutral-500">No saved addresses yet.</p>}
      </div>

      <form onSubmit={addAddress} className="mt-8 grid gap-4 rounded-xl2 border border-neutral-100 p-6 sm:grid-cols-2">
        <input value={form.label} onChange={(e) => setForm({ ...form, label: e.target.value })} placeholder="Label (Home, Office...)" className="rounded-lg border border-neutral-200 px-4 py-3 text-sm sm:col-span-2" />
        <input value={form.line1} onChange={(e) => setForm({ ...form, line1: e.target.value })} placeholder="Street Address" className="rounded-lg border border-neutral-200 px-4 py-3 text-sm sm:col-span-2" />
        <input value={form.city} onChange={(e) => setForm({ ...form, city: e.target.value })} placeholder="City" className="rounded-lg border border-neutral-200 px-4 py-3 text-sm" />
        <input value={form.phone} onChange={(e) => setForm({ ...form, phone: e.target.value })} placeholder="Phone" className="rounded-lg border border-neutral-200 px-4 py-3 text-sm" />
        <Button type="submit" className="sm:col-span-2">Save Address</Button>
      </form>
      <p className="mt-3 text-xs text-neutral-400">
        This demo keeps addresses in memory for the session. Persisting them to your account needs the User model's
        <code> addresses</code> field wired to a save API route once MongoDB is connected.
      </p>
    </main>
  );
}
