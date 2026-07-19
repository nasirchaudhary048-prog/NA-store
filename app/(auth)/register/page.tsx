"use client";

import { useState } from "react";
import { useRouter } from "next/navigation";
import Link from "next/link";
import { Button } from "@/components/ui/Button";

export default function RegisterPage() {
  const router = useRouter();
  const [name, setName] = useState("");
  const [email, setEmail] = useState("");
  const [password, setPassword] = useState("");
  const [error, setError] = useState<string | null>(null);
  const [loading, setLoading] = useState(false);

  async function handleSubmit(e: React.FormEvent) {
    e.preventDefault();
    setLoading(true);
    setError(null);
    const res = await fetch("/api/auth/register", {
      method: "POST",
      headers: { "Content-Type": "application/json" },
      body: JSON.stringify({ name, email, password }),
    });
    const data = await res.json();
    setLoading(false);
    if (!res.ok) {
      setError(typeof data.error === "string" ? data.error : "Registration failed.");
      return;
    }
    router.push("/account");
  }

  return (
    <main className="mx-auto flex max-w-md flex-col px-6 py-20">
      <h1 className="font-display text-3xl font-semibold">Create Account</h1>
      <p className="mt-2 text-sm text-neutral-500">Join N.A Store for faster checkout and order tracking.</p>
      <form onSubmit={handleSubmit} className="mt-8 space-y-4">
        <input value={name} onChange={(e) => setName(e.target.value)} required placeholder="Full Name" className="w-full rounded-lg border border-neutral-200 px-4 py-3 text-sm" />
        <input value={email} onChange={(e) => setEmail(e.target.value)} type="email" required placeholder="Email address" className="w-full rounded-lg border border-neutral-200 px-4 py-3 text-sm" />
        <input value={password} onChange={(e) => setPassword(e.target.value)} type="password" required minLength={6} placeholder="Password (min. 6 characters)" className="w-full rounded-lg border border-neutral-200 px-4 py-3 text-sm" />
        {error && <p className="text-sm text-red-600">{error}</p>}
        <Button type="submit" disabled={loading} className="w-full">{loading ? "Creating account…" : "Sign Up"}</Button>
      </form>
      <p className="mt-6 text-center text-sm text-neutral-500">
        Already have an account? <Link href="/login" className="font-semibold text-gold-dark underline">Log In</Link>
      </p>
    </main>
  );
}
