"use client";
import Link from "next/link";
import { useState } from "react";
import { Mail, Phone, MapPin, ArrowRight } from "lucide-react";
import { siteConfig, categories } from "@/config/site";
import { SiVisa, SiMastercard, SiAmericanexpress, SiPaypal, SiApplepay } from "react-icons/si";

const paymentMethods = [
  { label: "Visa", Icon: SiVisa, color: "#1A1F71", size: 28 },
  { label: "Mastercard", Icon: SiMastercard, color: "#EB001B", size: 27 },
  { label: "American Express", Icon: SiAmericanexpress, color: "#2E77BC", size: 23 },
  { label: "PayPal", Icon: SiPaypal, color: "#003087", size: 23 },
  { label: "Apple Pay", Icon: SiApplepay, color: "#000000", size: 29 },
] as const;

export function Footer() {
  const [email, setEmail] = useState("");
  const [subscribed, setSubscribed] = useState(false);

  return (
    <footer className="bg-[var(--navy)] text-[#F8F6F2]">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 py-16">
        <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-6 gap-8 mb-12">
          <div className="lg:col-span-2">
            <h3 className="font-[var(--font-display)] text-2xl font-bold mb-3">Tonic</h3>
            <p className="text-sm text-white/60 mb-6 max-w-xs">{siteConfig.description}</p>
            <div className="space-y-2 text-sm text-white/60">
              <div className="flex items-center gap-2"><MapPin size={14} /> {siteConfig.address.street}, {siteConfig.address.city}, {siteConfig.address.state} {siteConfig.address.zip}</div>
              <div className="flex items-center gap-2"><Phone size={14} /> {siteConfig.phone}</div>
              <div className="flex items-center gap-2"><Mail size={14} /> {siteConfig.email}</div>
            </div>
          </div>
          <div>
            <h4 className="text-sm font-semibold uppercase tracking-wider mb-4">Shop</h4>
            <ul className="space-y-2">
              {categories.map((cat) => (
                <li key={cat.id}><Link href={`/shop?cat=${cat.slug}`} className="text-sm text-white/60 hover:text-[var(--accent-soft)] transition-colors">{cat.name}</Link></li>
              ))}
              <li><Link href="/shop" className="text-sm text-white/60 hover:text-[var(--accent-soft)] transition-colors">Shop All</Link></li>
            </ul>
          </div>
          <div>
            <h4 className="text-sm font-semibold uppercase tracking-wider mb-4">Support</h4>
            <ul className="space-y-2">
              <li><Link href="/contact" className="text-sm text-white/60 hover:text-[var(--accent-soft)] transition-colors">Contact Us</Link></li>
              <li><Link href="/faq" className="text-sm text-white/60 hover:text-[var(--accent-soft)] transition-colors">FAQ</Link></li>
              <li><Link href="/serving-guide" className="text-sm text-white/60 hover:text-[var(--accent-soft)] transition-colors">Serving Guide</Link></li>
              <li><Link href="/shipping" className="text-sm text-white/60 hover:text-[var(--accent-soft)] transition-colors">Shipping</Link></li>
              <li><Link href="/returns" className="text-sm text-white/60 hover:text-[var(--accent-soft)] transition-colors">Returns</Link></li>
              <li><Link href="/warranty" className="text-sm text-white/60 hover:text-[var(--accent-soft)] transition-colors">Warranty</Link></li>
            </ul>
          </div>
          <div>
            <h4 className="text-sm font-semibold uppercase tracking-wider mb-4">Legal</h4>
            <ul className="space-y-2">
              <li><Link href="/privacy" className="text-sm text-white/60 hover:text-[var(--accent-soft)] transition-colors">Privacy Policy</Link></li>
              <li><Link href="/terms" className="text-sm text-white/60 hover:text-[var(--accent-soft)] transition-colors">Terms of Service</Link></li>
              <li><Link href="/cookie-policy" className="text-sm text-white/60 hover:text-[var(--accent-soft)] transition-colors">Cookie Policy</Link></li>
              <li><Link href="/refund" className="text-sm text-white/60 hover:text-[var(--accent-soft)] transition-colors">Refund Policy</Link></li>
              <li><Link href="/prop65" className="text-sm text-white/60 hover:text-[var(--accent-soft)] transition-colors">Prop 65 Warning</Link></li>
              <li><Link href="/privacy#ccpa" className="text-sm text-white/60 hover:text-[var(--accent-soft)] transition-colors">Do Not Sell My Info</Link></li>
              <li><Link href="/accessibility" className="text-sm text-white/60 hover:text-[var(--accent-soft)] transition-colors">Accessibility</Link></li>
            </ul>
          </div>
          <div>
            <h4 className="text-sm font-semibold uppercase tracking-wider mb-4">Newsletter</h4>
            <p className="text-sm text-white/60 mb-4">Subscribe for 15% off your first order and functional beverage insights.</p>
            {subscribed ? (
              <p className="text-sm text-[var(--accent-soft)]">Thanks for subscribing!</p>
            ) : (
              <form onSubmit={(e) => { e.preventDefault(); if (email) setSubscribed(true); }} className="flex flex-col gap-2 sm:flex-row">
                <input type="email" required value={email} onChange={(e) => setEmail(e.target.value)} placeholder="Email address" className="w-full min-w-0 flex-1 bg-white/10 border border-white/15 rounded-[var(--radius-sm)] px-3 py-2 text-sm text-white placeholder:text-white/40 focus:outline-none focus:border-[var(--accent-soft)]" />
                <button type="submit" className="inline-flex w-full shrink-0 items-center justify-center gap-2 bg-[var(--accent)] text-white rounded-[var(--radius-sm)] px-3 py-2 text-sm font-semibold hover:bg-[var(--accent-hover)] transition-colors sm:w-auto" aria-label="Subscribe">Subscribe <ArrowRight size={16} /></button>
              </form>
            )}
          </div>
        </div>
        <div className="border-t border-white/10 pt-6 flex flex-col md:flex-row items-center justify-between gap-5">
          <p className="text-xs text-white/40">&copy; {new Date().getFullYear()} {siteConfig.legal.companyName}. All rights reserved.</p>
          <div className="flex max-w-full flex-col items-center gap-2 md:items-end">
            <p className="text-[10px] font-semibold uppercase tracking-[0.12em] text-white/45">Payment options</p>
            <ul className="flex max-w-full flex-wrap justify-center gap-2 md:justify-end" aria-label="Payment options">
              {paymentMethods.map(({ label, Icon, color, size }) => (
                <li key={label}>
                  <span className="flex h-8 w-12 items-center justify-center rounded-md border border-[#102A88]/15 bg-white shadow-sm sm:h-[34px] sm:w-[52px]" title={label}>
                    <Icon size={size} color={color} aria-hidden="true" />
                    <span className="sr-only">{label}</span>
                  </span>
                </li>
              ))}
            </ul>
          </div>
        </div>
      </div>
    </footer>
  );
}
