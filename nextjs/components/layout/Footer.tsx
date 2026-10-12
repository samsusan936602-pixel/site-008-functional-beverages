"use client";
import { PaymentMarks } from "@/components/PaymentMarks";
import Link from "next/link";
import { Mail, MapPin } from "lucide-react";
import { siteConfig, categories } from "@/config/site";
export function Footer() {
  return (
    <footer className="bg-[var(--navy)] text-[#F8F6F2]">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 py-16">
        <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-6 gap-8 mb-12">
          <div className="lg:col-span-2">
            <h3 className="font-[var(--font-display)] text-xl sm:text-2xl font-bold mb-3">Vaylen Commerce</h3>
            <p className="text-sm text-white/60 mb-6 max-w-xs">{siteConfig.description}</p>
            <div className="space-y-2 text-sm text-white/60 break-words"><a href="tel:+17086346041" className="block underline">{siteConfig.phone}</a>
              <div className="flex items-start gap-2"><MapPin size={14} className="shrink-0 mt-1" /> {siteConfig.address.street}, {siteConfig.address.city}, {siteConfig.address.state} {siteConfig.address.zip}</div>
              <div className="flex items-center gap-2"><Mail size={14} className="shrink-0 mt-1" /> <a href={`mailto:${siteConfig.email}`}>{siteConfig.email}</a></div>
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
            <h4 className="text-sm font-semibold uppercase tracking-wider mb-4">Need help?</h4><p className="text-sm text-white/60 mb-4">Contact our team with product or store questions.</p><a href={`mailto:${siteConfig.email}`} className="text-sm underline">Email support</a>
          </div>
        </div>
        <div className="border-t border-white/10 pt-6 flex flex-col md:flex-row items-center justify-between gap-5">
          <p className="text-xs text-white/40">&copy; {new Date().getFullYear()} {siteConfig.legal.companyName}. All rights reserved.</p>
          <div><p className="text-xs text-white/60 mb-2">Card payments</p><PaymentMarks/></div>
        </div>
      </div>
    </footer>
  );
}

