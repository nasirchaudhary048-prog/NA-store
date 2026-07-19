"use client";

import { useState, Suspense } from "react";
import { useRouter, useSearchParams } from "next/navigation";
import Link from "next/link";
import { Button } from "@/components/ui/Button";

function LoginForm() {
  const router = useRouter();
  const params = useSearchParams();
  const [email, setEmail] = useState("");
  const [password, setPassword] = useState("");
  const [error, setError] = useState<string | null>(null);
  const [loading, setLoading] = useState(false);

  async function handleSubmit(e: React.FormEvent) {
    e.preventDefault();
    setLoading(true);
    setError(null);
    const res = await fetch("/api/auth/login", {
      method: "POST",
      headers: { "Content-Type": "application/json" },
      body: JSON.stringify({ email, password }),
    });
    const data = await res.json();
    setLoading(false);
    if (!res.ok) {
      setError(data.error ?? "Login failed.");
      return;
    }
    router.push(params.get("redirect") ?? "/account");
  }

  return (
    <main className="mx-auto flex max-w-md flex-col px-6 py-20">
      <h1 className="font-display text-3xl font-semibold">Log In</h1>
      <p className="mt-2 text-sm text-neutral-500">Welcome back to N.A Store.</p>
      <form onSubmit={handleSubmit} className="mt-8 space-y-4">
        <input value={email} onChange={(e) => setEmail(e.target.value)} type="email" required placeholder="Email address" className="w-full rounded-lg border border-neutral-200 px-4 py-3 text-sm" />
        <input value={password} onChange={(e) => setPassword(e.target.value)} type="password" required placeholder="Password" className="w-full rounded-lg border border-neutral-200 px-4 py-3 text-sm" />
        {error && <p className="text-sm text-red-600">{error}</p>}
        <Button type="submit" disabled={loading} className="w-full">{loading ? "Logging in…" : "Log In"}</Button>
      </form>
      <div className="mt-6 space-y-2 text-center text-sm text-neutral-500">
        <p><Link href="/forgot-password" className="underline">Forgot password?</Link></p>
        <p>Don&apos;t have an account? <Link href="/register" className="font-semibold text-gold-dark underline">Sign Up</Link></p>
      </div>
      <div className="mt-8 grid grid-cols-3 gap-3">
        <button className="rounded-lg border border-neutral-200 py-2 text-xs font-semibold" disabled title="Wire up Google OAuth in a later module">Google</button>
        <button className="rounded-lg border border-neutral-200 py-2 text-xs font-semibold" disabled title="Wire up Facebook OAuth in a later module">Facebook</button>
        <button className="rounded-lg border border-neutral-200 py-2 text-xs font-semibold" disabled title="Wire up Apple Sign-In in a later module">Apple</button>
      </div>
    </main>
  );
}

export default function LoginPage() {
  return (
    <Suspense fallback={null}>
      <LoginForm />
    </Suspense>
  );
}
