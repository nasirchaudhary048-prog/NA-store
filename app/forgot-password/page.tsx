"use client";

import { useState } from "react";
import { Button } from "@/components/ui/Button";

export default function ForgotPasswordPage() {
  const [sent, setSent] = useState(false);
  return (
    <main className="mx-auto max-w-md px-6 py-20">
      <h1 className="font-display text-3xl font-semibold">Forgot Password</h1>
      <p className="mt-2 text-sm text-neutral-500">Enter your email and we'll send a reset link (OTP flow can replace this once SMS/email provider is configured).</p>
      <form onSubmit={(e) => { e.preventDefault(); setSent(true); }} className="mt-8 space-y-4">
        <input required type="email" placeholder="Email address" className="w-full rounded-lg border border-neutral-200 px-4 py-3 text-sm" />
        <Button type="submit" className="w-full">Send Reset Link</Button>
        {sent && <p className="text-sm text-gold-dark">If an account exists for that email, a reset link has been sent.</p>}
      </form>
    </main>
  );
}
