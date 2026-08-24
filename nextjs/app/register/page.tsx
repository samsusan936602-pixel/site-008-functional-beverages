"use client";
import { useState } from "react";
import Link from "next/link";
import { useAuthStore } from "@/lib/store/auth";
import { useToast } from "@/components/ui/Toast";

export default function RegisterPage() {
  const [name, setName] = useState("");
  const [email, setEmail] = useState("");
  const [password, setPassword] = useState("");
  const register = useAuthStore((s) => s.login);
  const { showToast } = useToast();

  const handleSubmit = async (e: React.FormEvent) => {
    e.preventDefault();
    const res = await fetch("/api/auth/register", { method: "POST", headers: { "Content-Type": "application/json" }, body: JSON.stringify({ name, email, password }) });
    const data = await res.json();
    if (data.user) { register(data.user); showToast("Account created!"); window.location.href = "/account"; }
    else { showToast(data.error || "Registration failed", "error"); }
  };

  return (
    <div className="max-w-md mx-auto px-4 sm:px-6 lg:px-8 py-16">
      <div className="copper-bar mb-4" />
      <h1 className="font-[var(--font-display)] text-3xl font-bold text-[var(--navy)] mb-2">Create Account</h1>
      <p className="text-[var(--text-secondary)] mb-8">Join Tonic for faster checkout and order tracking.</p>
      <form onSubmit={handleSubmit} className="space-y-4">
        <input required placeholder="Full name" value={name} onChange={(e) => setName(e.target.value)} className="input-brand w-full" />
        <input required type="email" placeholder="Email" value={email} onChange={(e) => setEmail(e.target.value)} className="input-brand w-full" />
        <input required type="password" placeholder="Password" value={password} onChange={(e) => setPassword(e.target.value)} className="input-brand w-full" />
        <button type="submit" className="btn-primary w-full">Create Account</button>
      </form>
      <p className="text-sm text-[var(--text-muted)] mt-6 text-center">Already have an account? <Link href="/login" className="link-underline text-[var(--accent)]">Log In</Link></p>
    </div>
  );
}