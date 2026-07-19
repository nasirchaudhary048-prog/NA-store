import Link from "next/link";
import { CheckCircle2 } from "lucide-react";
import { Button } from "@/components/ui/Button";

export default function CheckoutSuccessPage() {
  return (
    <main className="mx-auto flex max-w-xl flex-col items-center px-6 py-24 text-center">
      <CheckCircle2 size={56} className="text-gold-dark" />
      <h1 className="mt-6 font-display text-3xl font-semibold">Order Placed Successfully!</h1>
      <p className="mt-3 text-neutral-600">
        Thank you for shopping with N.A Store. A confirmation has been sent to your email/phone, and you can track
        progress anytime from your account dashboard.
      </p>
      <div className="mt-8 flex gap-4">
        <Link href="/account/orders"><Button>Track Order</Button></Link>
        <Link href="/shop"><Button variant="outline">Continue Shopping</Button></Link>
      </div>
    </main>
  );
}
