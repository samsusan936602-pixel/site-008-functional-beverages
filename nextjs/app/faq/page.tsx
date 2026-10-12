"use client";
import { useState } from "react";
import { ChevronDown } from "lucide-react";

const FAQS = [
{cat:"Payment",q:"Can I place an order?",a:"Review your order in checkout, then use the secure payment form when payment processing is available. Your order is confirmed only after the payment is verified."},
{cat:"Orders",q:"Where do you ship?",a:"We ship to United States addresses. Standard shipping is $7.95, or free on orders of $75 or more. Tax is $0.00. International billing addresses need a separate US shipping address."},
{cat:"Returns",q:"How do I ask about a return?",a:"Email support@vaylencommerce.com with your order reference and the issue. See our Returns Policy for eligibility."},
{cat:"Products",q:"Where can I verify ingredients and allergens?",a:"Check the manufacturer’s current packaging and label. Catalog descriptions, prices, and availability are snapshots and may change."},
{cat:"Products",q:"Are all products third-party tested?",a:"We have not independently verified testing for every product. Contact the manufacturer for product-specific certificates and testing information."},
{cat:"Account",q:"Do I need an account?",a:"No. You can create a local account saved only in this browser. It does not sync to other devices or provide order history. The cart and checkout also work for guests."},
{cat:"Payment",q:"Are subscriptions or discounts available?",a:"Recurring subscriptions and newsletter discounts are not currently offered."},
{cat:"Products",q:"How can I contact you?",a:"Email support@vaylencommerce.com. The contact page opens your email application; send your message from there."},
];
const CATS = ["All", "Orders", "Returns", "Products", "Account", "Payment"];

export default function FAQPage() {
  const [activeCat, setActiveCat] = useState("All");
  const [openIdx, setOpenIdx] = useState<number | null>(null);
  const filtered = activeCat === "All" ? FAQS : FAQS.filter((f) => f.cat === activeCat);
  return (
    <div className="max-w-3xl mx-auto px-4 sm:px-6 lg:px-8 py-16">
      <div className="copper-bar mb-4" />
      <h1 className="font-[var(--font-display)] text-4xl font-bold text-[var(--navy)] mb-2">Frequently Asked Questions</h1>
      <p className="text-[var(--text-secondary)] mb-8">Find answers to common questions about our products, shipping, and policies.</p>
      <div className="flex flex-wrap gap-2 mb-8">
        {CATS.map((c) => (
          <button key={c} onClick={() => { setActiveCat(c); setOpenIdx(null); }} className={`px-4 py-2 rounded-full text-sm font-medium transition-colors ${activeCat === c ? "bg-[var(--navy)] text-white" : "bg-[var(--surface)] border border-[var(--border)] text-[var(--text-secondary)] hover:border-[var(--accent)]"}`}>{c}</button>
        ))}
      </div>
      <div className="space-y-3">
        {filtered.map((faq, i) => (
          <div key={i} className="border border-[var(--border)] rounded-[var(--radius-lg)] overflow-hidden">
            <button onClick={() => setOpenIdx(openIdx === i ? null : i)} className="w-full flex items-center justify-between p-4 text-left hover:bg-[var(--bg-secondary)] transition-colors">
              <span className="text-sm font-medium text-[var(--text)]">{faq.q}</span>
              <ChevronDown size={18} className={`text-[var(--text-muted)] transition-transform flex-shrink-0 ml-2 ${openIdx === i ? "rotate-180" : ""}`} />
            </button>
            {openIdx === i && (
              <div className="px-4 pb-4 text-sm text-[var(--text-secondary)] leading-relaxed">{faq.a}</div>
            )}
          </div>
        ))}
      </div>
    </div>
  );
}