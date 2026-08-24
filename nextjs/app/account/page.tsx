"use client";
import Link from "next/link";
import { useAuthStore } from "@/lib/store/auth";
import { useCartStore } from "@/lib/store/cart";

export default function AccountPage() {
  const { user, isAuthenticated, logout } = useAuthStore();
  const itemCount = useCartStore((s) => s.itemCount);

  if (!isAuthenticated) {
    return (
      <div className="max-w-md mx-auto px-4 py-20 text-center">
        <h1 className="font-[var(--font-display)] text-2xl font-bold text-[var(--navy)] mb-4">Please log in</h1>
        <Link href="/login" className="btn-primary">Log In</Link>
      </div>
    );
  }

  return (
    <div className="max-w-4xl mx-auto px-4 sm:px-6 lg:px-8 py-16">
      <div className="copper-bar mb-4" />
      <div className="flex items-center justify-between mb-8">
        <div>
          <h1 className="font-[var(--font-display)] text-3xl font-bold text-[var(--navy)]">My Account</h1>
          <p className="text-[var(--text-secondary)]">{user?.email}</p>
        </div>
        <button onClick={() => { logout(); window.location.href = "/"; }} className="btn-ghost">Log Out</button>
      </div>
      <div className="grid grid-cols-1 md:grid-cols-3 gap-6">
        <Link href="/cart" className="card-brand p-6 hover:border-[var(--accent)] transition-colors">
          <h3 className="font-[var(--font-display)] text-lg font-bold text-[var(--navy)] mb-1">Cart</h3>
          <p className="text-sm text-[var(--text-secondary)]">{itemCount} item{itemCount !== 1 ? "s" : ""}</p>
        </Link>
        <div className="card-brand p-6">
          <h3 className="font-[var(--font-display)] text-lg font-bold text-[var(--navy)] mb-1">Orders</h3>
          <p className="text-sm text-[var(--text-muted)]">No orders yet</p>
        </div>
        <div className="card-brand p-6">
          <h3 className="font-[var(--font-display)] text-lg font-bold text-[var(--navy)] mb-1">Subscriptions</h3>
          <p className="text-sm text-[var(--text-muted)]">No active subscriptions</p>
        </div>
      </div>
    </div>
  );
}