"use client";

import { useRouter } from "next/navigation";

export function LogoutButton() {
  const router = useRouter();
  async function handleLogout() {
    await fetch("/api/auth/logout", { method: "POST" });
    router.push("/");
    router.refresh();
  }
  return (
    <button onClick={handleLogout} className="rounded-full border border-neutral-200 px-6 py-2 text-sm font-semibold hover:bg-haze">
      Log Out
    </button>
  );
}
