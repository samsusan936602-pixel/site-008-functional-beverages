"use client";
import { useState } from "react";
import Link from "next/link";
import { CheckCircle2, Lock } from "lucide-react";
import { useCartStore } from "@/lib/store/cart";
import { formatUSD } from "@/lib/format";
import { siteConfig } from "@/config/site";

export default function CheckoutPage() {
  const { items, subtotal, clear } = useCartStore();
  const [step, setStep] = useState(1);
  const [submitted, setSubmitted] = useState(false);

  if (submitted) {
    return (
      <div className="max-w-2xl mx-auto px-4 py-20 text-center">
        <CheckCircle2 size={64} className="text-[var(--success)] mx-auto mb-6" />
        <h1 className="font-[var(--font-display)] text-3xl font-bold text-[var(--navy)] mb-4">Demo Order Placed</h1>
        <p className="text-[var(--text-secondary)] mb-2">This is a development preview. No payment was processed and no order was shipped.</p>
        <p className="text-sm text-[var(--text-muted)] mb-8">Demo confirmation: TON-DEMO-{Math.random().toString(36).slice(2, 8).toUpperCase()}</p>
        <Link href="/shop" className="btn-primary">Continue Shopping</Link>
      </div>
    );
  }

  if (items.length === 0) {
    return (
      <div className="max-w-2xl mx-auto px-4 py-20 text-center">
        <p className="text-[var(--text-secondary)] mb-4">Your cart is empty</p>
        <Link href="/shop" className="btn-primary">Start Shopping</Link>
      </div>
    );
  }

  const shipping = subtotal >= siteConfig.shipping.freeThreshold * 100 ? 0 : siteConfig.shipping.standardRate * 100;
  const total = subtotal + shipping;

  return (
    <div className="max-w-6xl mx-auto px-4 sm:px-6 lg:px-8 py-8">
      <div className="bg-[var(--accent)]/10 border border-[var(--accent)]/20 rounded-[var(--radius-lg)] p-4 mb-6 text-sm text-[var(--text-secondary)]">
        <Lock className="inline mr-2" size={14} /> Development preview — no payment is processed. Do not enter real payment information.
      </div>
      <div className="bg-[var(--bg-secondary)] rounded-[var(--radius-sm)] p-3 mb-6 text-sm text-[var(--text-secondary)]">
        Checking out as a guest. <Link href="/login" className="link-underline text-[var(--accent)]">Log in</Link> for faster checkout and order tracking — or continue without an account.
      </div>
      <h1 className="font-[var(--font-display)] text-3xl font-bold text-[var(--navy)] mb-8">Checkout</h1>
      <div className="grid grid-cols-1 lg:grid-cols-2 gap-12">
        <div>
          <div className="flex gap-4 mb-8">
            {[1, 2, 3].map((s) => (
              <div key={s} className={`flex items-center gap-2 ${step >= s ? "text-[var(--accent)]" : "text-[var(--text-muted)]"}`}>
                <div className={`w-7 h-7 rounded-full flex items-center justify-center text-xs font-bold ${step >= s ? "bg-[var(--accent)] text-white" : "bg-[var(--bg-secondary)]"}`}>{s}</div>
                <span className="text-sm font-medium">{s === 1 ? "Contact" : s === 2 ? "Shipping" : "Review"}</span>
              </div>
            ))}
          </div>
          {step === 1 && (
            <form onSubmit={(e) => { e.preventDefault(); setStep(2); }} className="space-y-4">
              <div className="grid grid-cols-2 gap-4">
                <input required placeholder="First name" className="input-brand" />
                <input required placeholder="Last name" className="input-brand" />
              </div>
              <input required type="email" placeholder="Email address" className="input-brand w-full" />
              <input required type="tel" placeholder="Phone number" className="input-brand w-full" />
              <button type="submit" className="btn-primary w-full">Continue to Shipping</button>
            </form>
          )}
          {step === 2 && (
            <form onSubmit={(e) => { e.preventDefault(); setStep(3); }} className="space-y-4">
              <input required placeholder="Street address" className="input-brand w-full" />
              <div className="grid grid-cols-2 gap-4">
                <input required placeholder="City" className="input-brand" />
                <input required placeholder="State" className="input-brand" />
              </div>
              <div className="grid grid-cols-2 gap-4">
                <input required placeholder="ZIP code" className="input-brand" />
                <select className="input-brand" defaultValue="US"><option value="US">United States</option></select>
              </div>
              <div className="flex gap-3">
                <button type="button" onClick={() => setStep(1)} className="btn-ghost">Back</button>
                <button type="submit" className="btn-primary flex-1">Continue to Review</button>
              </div>
            </form>
          )}
          {step === 3 && (
            <div className="space-y-4">
              <div className="border border-[var(--border)] rounded-[var(--radius-lg)] p-4">
                <p className="text-sm font-medium text-[var(--text)] mb-2">Ship to: United States</p>
                <p className="text-xs text-[var(--text-muted)]">Standard shipping (3-5 business days)</p>
              </div>
              <div className="bg-[var(--bg-secondary)] rounded-[var(--radius-sm)] p-4 text-sm text-[var(--text-secondary)]">
                <p className="font-medium text-[var(--text)] mb-1">Payment</p>
                <p>No payment processed in demo mode.</p>
              </div>
              <div className="flex gap-3">
                <button type="button" onClick={() => setStep(2)} className="btn-ghost">Back</button>
                <button onClick={() => { clear(); setSubmitted(true); }} className="btn-primary flex-1">Place Demo Order</button>
              </div>
            </div>
          )}
        </div>
        <div>
          <div className="border border-[var(--border)] rounded-[var(--radius-lg)] p-6 sticky top-24">
            <h2 className="text-sm font-semibold text-[var(--text)] mb-4">Order Summary</h2>
            <div className="space-y-3 mb-4">
              {items.map((item) => (
                <div key={item.id} className="flex gap-3">
                  <img src={item.image} alt={item.title} className="w-12 h-12 object-cover rounded" />
                  <div className="flex-1">
                    <p className="text-xs font-medium text-[var(--text)] line-clamp-1">{item.title}</p>
                    <p className="text-xs text-[var(--text-muted)]">{item.variantTitle} × {item.quantity}</p>
                  </div>
                  <p className="text-xs font-medium text-[var(--navy)]">{formatUSD(item.price * item.quantity)}</p>
                </div>
              ))}
            </div>
            <div className="border-t border-[var(--border)] pt-4 space-y-2 text-sm">
              <div className="flex justify-between text-[var(--text-secondary)]"><span>Subtotal</span><span>{formatUSD(subtotal)}</span></div>
              <div className="flex justify-between text-[var(--text-secondary)]"><span>Shipping</span><span>{shipping === 0 ? "Free" : formatUSD(shipping)}</span></div>
              <div className="flex justify-between text-base font-bold text-[var(--navy)] pt-2 border-t border-[var(--border)]"><span>Total</span><span>{formatUSD(total)}</span></div>
            </div>
          </div>
        </div>
      </div>
    </div>
  );
}