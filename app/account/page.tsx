import Link from "next/link";
import { cookies } from "next/headers";
import { verifySession, SESSION_COOKIE } from "@/lib/session";
import { LogoutButton } from "@/components/layout/LogoutButton";

export default async function AccountPage() {
  const token = cookies().get(SESSION_COOKIE)?.value;
  const session = token ? await verifySession(token) : null;

  return (
    <main className="mx-auto max-w-4xl px-6 py-16">
      <h1 className="font-display text-3xl font-semibold">My Account</h1>
      {session ? (
        <p className="mt-2 text-sm text-neutral-500">Signed in as {session.email}</p>
      ) : (
        <p className="mt-2 text-sm text-neutral-500">Session details unavailable — try logging in again.</p>
      )}

      <div className="mt-10 grid gap-4 sm:grid-cols-2">
        {[
          { href: "/account/orders", label: "My Orders", desc: "Track current and past orders." },
          { href: "/account/wishlist", label: "Wishlist", desc: "Products you've saved for later." },
          { href: "/account/addresses", label: "Addresses", desc: "Manage shipping addresses." },
          { href: "/account", label: "Profile & Security", desc: "Update your name, password and 2FA." },
        ].map((item) => (
          <Link key={item.href} href={item.href} className="rounded-xl2 border border-neutral-100 p-6 shadow-premium hover:-translate-y-0.5 transition-transform">
            <h3 className="font-display text-lg font-semibold">{item.label}</h3>
            <p className="mt-1 text-sm text-neutral-500">{item.desc}</p>
          </Link>
        ))}
      </div>

      <div className="mt-10">
        <LogoutButton />
      </div>
    </main>
  );
}
