"use client";

import { useState } from "react";
import { loadStripe } from "@stripe/stripe-js";
import { Elements, PaymentElement, useStripe, useElements } from "@stripe/react-stripe-js";
import { Button } from "@/components/ui/Button";

const stripePromise = process.env.NEXT_PUBLIC_STRIPE_PUBLISHABLE_KEY
  ? loadStripe(process.env.NEXT_PUBLIC_STRIPE_PUBLISHABLE_KEY)
  : null;

function InnerForm({ onSuccess }: { onSuccess: () => void }) {
  const stripe = useStripe();
  const elements = useElements();
  const [error, setError] = useState<string | null>(null);
  const [submitting, setSubmitting] = useState(false);

  async function handleSubmit(e: React.FormEvent) {
    e.preventDefault();
    if (!stripe || !elements) return;
    setSubmitting(true);
    const { error: confirmError } = await stripe.confirmPayment({ elements, redirect: "if_required" });
    setSubmitting(false);
    if (confirmError) {
      setError(confirmError.message ?? "Payment failed.");
      return;
    }
    onSuccess();
  }

  return (
    <form onSubmit={handleSubmit} className="space-y-4">
      <PaymentElement />
      {error && <p className="text-sm text-red-600">{error}</p>}
      <Button type="submit" disabled={!stripe || submitting} className="w-full">
        {submitting ? "Processing…" : "Pay Now"}
      </Button>
    </form>
  );
}

export function StripeCardForm({ amount, onSuccess }: { amount: number; onSuccess: () => void }) {
  const [clientSecret, setClientSecret] = useState<string | null>(null);
  const [error, setError] = useState<string | null>(null);

  async function initPayment() {
    setError(null);
    const res = await fetch("/api/checkout/create-payment-intent", {
      method: "POST",
      headers: { "Content-Type": "application/json" },
      body: JSON.stringify({ amount, currency: "pkr" }),
    });
    const data = await res.json();
    if (!res.ok) {
      setError(data.error ?? "Could not start card payment.");
      return;
    }
    setClientSecret(data.clientSecret);
  }

  if (!stripePromise) {
    return (
      <p className="rounded-lg bg-haze p-4 text-sm text-neutral-600">
        Card payments aren&apos;t configured yet. Add <code>STRIPE_SECRET_KEY</code> and{" "}
        <code>NEXT_PUBLIC_STRIPE_PUBLISHABLE_KEY</code> to <code>.env.local</code> to enable Stripe.
      </p>
    );
  }

  if (!clientSecret) {
    return (
      <div>
        {error && <p className="mb-3 text-sm text-red-600">{error}</p>}
        <Button onClick={initPayment} className="w-full">Continue to Card Payment</Button>
      </div>
    );
  }

  return (
    <Elements stripe={stripePromise} options={{ clientSecret }}>
      <InnerForm onSuccess={onSuccess} />
    </Elements>
  );
}
