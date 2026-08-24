"use client";
import { useState } from "react";
import { ChevronDown } from "lucide-react";
import { siteConfig } from "@/config/site";

const FAQS = [
  { cat: "Orders", q: "How long does shipping take?", a: `Standard shipping takes 3-5 business days within the United States. Expedited (2-day) and overnight options are available at checkout. Orders over $${siteConfig.shipping.freeThreshold} ship free.` },
  { cat: "Orders", q: "Do you ship internationally?", a: "No, we currently ship only within the United States, including APO/FPO addresses and PO Boxes." },
  { cat: "Orders", q: "Can I modify or cancel my order?", a: "Orders can be modified or canceled within 2 hours of placement. Contact support@tonic.shop with your order number." },
  { cat: "Returns", q: `What is the return window?`, a: `We offer a ${siteConfig.returnsWindowDays}-day return window from delivery date. See our Returns Policy for details.` },
  { cat: "Returns", q: "How do I start a return?", a: "Email support@tonic.shop with your order number and reason for return. We'll send a return label within 24 hours." },
  { cat: "Products", q: "Are these products FDA approved?", a: "Dietary supplements are not FDA-approved, but they are regulated under DSHEA. All products are manufactured in FDA-registered facilities following GMP guidelines." },
  { cat: "Products", q: "Do you third-party test?", a: "Yes. Every batch is tested by an independent ISO-accredited lab for purity, potency, and contaminants (heavy metals, microbes)." },
  { cat: "Products", q: "Are the ingredients vegan?", a: "Product-specific — check the materials list on each product page. Collagen products are bovine-sourced; mushroom and adaptogen products are typically vegan." },
  { cat: "Products", q: "How should I store these products?", a: "Store in a cool, dry place away from direct sunlight. Some products require refrigeration after mixing — check the product label." },
  { cat: "Subscriptions", q: "Do you offer subscriptions?", a: "Subscribe & Save is available on most products, offering 15% off and flexible delivery intervals (30, 45, or 60 days)." },
  { cat: "Subscriptions", q: "Can I skip a delivery?", a: "Yes, log into your account and skip any delivery up to 48 hours before the scheduled ship date." },
  { cat: "Safety", q: "Can I take these with medication?", a: "Consult your healthcare provider before combining functional beverages with prescription medications. Some adaptogens and compounds may interact with certain drugs." },
  { cat: "Safety", q: "Are these safe during pregnancy?", a: "Consult your healthcare provider. Some adaptogens (ashwagandha, rhodiola) and stimulants are not recommended during pregnancy." },
  { cat: "Safety", q: "Are these products Prop 65 compliant?", a: "Yes. See our Proposition 65 warning page for details on lead and other chemical disclosures required by California law." },
  { cat: "Account", q: "How do I create an account?", a: "Click the account icon in the header and select Register. You'll need an email address and password." },
  { cat: "Account", q: "I forgot my password", a: "Click 'Forgot Password' on the login page. We'll send a reset link to your email." },
  { cat: "Payment", q: "What payment methods do you accept?", a: "Visa, Mastercard, American Express, Discover, PayPal, and Apple Pay. This is a demo store — no real payment is processed." },
  { cat: "Payment", q: "Is checkout secure?", a: "This is a development preview. No payment information is collected or processed. When fully launched, checkout will use PCI-compliant payment processing." },
];

const CATS = ["All", "Orders", "Returns", "Products", "Subscriptions", "Safety", "Account", "Payment"];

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