import { siteConfig } from "@/config/site";

export const metadata = { title: "Proposition 65 Warning — Vaylen Commerce", description: "California Proposition 65 Warning for Vaylen Commerce products" };

export default function Prop65Page() {
  return (
    <div className="max-w-3xl mx-auto px-4 sm:px-6 lg:px-8 py-16">
      <div className="copper-bar mb-4" />
      <h1 className="font-[var(--font-display)] text-4xl font-bold text-[var(--navy)] mb-2">Proposition 65 Warning</h1>
      <p className="text-sm text-[var(--text-muted)] mb-8">Last updated: September 14, 2026</p>
      <div className="prose-legal">
<h2>Product-specific warnings</h2><p>Check each product’s current packaging and the manufacturer’s information for any applicable California Proposition 65 warning. This page does not establish a warning or exposure level for every product in our catalog.</p><h2>Testing information</h2><p>We have not independently verified product-specific laboratory certificates, heavy metal levels, or manufacturing certifications for every catalog item. Contact the manufacturer for current testing documentation.</p><h2>Official information</h2><p>For official information, visit <a href="https://www.p65warnings.ca.gov" target="_blank" rel="noopener noreferrer">California’s Proposition 65 warnings website</a>.</p><h2>Questions</h2><p>Email <a href={`mailto:${siteConfig.email}`}>{siteConfig.email}</a> with the product name and your question.</p>
      </div>
    </div>
  );
}