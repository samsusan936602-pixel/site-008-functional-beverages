"use client";
import { useState } from "react";
import Link from "next/link";
import { siteConfig } from "@/config/site";
import { useAuthStore } from "@/lib/store/auth";
import { useToast } from "@/components/ui/Toast";

export default function LoginPage() {
  const [email, setEmail] = useState("");
  const [password, setPassword] = useState("");
  const login = useAuthStore((s) => s.login);
  const { showToast } = useToast();

  const handleSubmit = async (e: React.FormEvent) => {
    e.preventDefault();
    const res = await fetch("/api/auth/login", { method: "POST", headers: { "Content-Type": "application/json" }, body: JSON.stringify({ email, password }) });
    const data = await res.json();
    if (data.user) { login(data.user); showToast("Logged in!"); window.location.href = "/account"; }
    else { showToast(data.error || "Login failed", "error"); }
  };

  return (
    <div className="max-w-md mx-auto px-4 sm:px-6 lg:px-8 py-16">
      <div className="copper-bar mb-4" />
      <h1 className="font-[var(--font-display)] text-3xl font-bold text-[var(--navy)] mb-2">Log In</h1>
      <p className="text-[var(--text-secondary)] mb-8">Access your Tonic account.</p>
      <form onSubmit={handleSubmit} className="space-y-4">
        <input required type="email" placeholder="Email" value={email} onChange={(e) => setEmail(e.target.value)} className="input-brand w-full" />
        <input required type="password" placeholder="Password" value={password} onChange={(e) => setPassword(e.target.value)} className="input-brand w-full" />
        <button type="submit" className="btn-primary w-full">Log In</button>
      </form>
      <p className="text-sm text-[var(--text-muted)] mt-6 text-center">Don't have an account? <Link href="/register" className="link-underline text-[var(--accent)]">Register</Link></p>
    </div>
  );
}