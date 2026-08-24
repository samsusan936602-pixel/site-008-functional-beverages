import { siteConfig } from "@/config/site";

export const metadata = { title: "Proposition 65 Warning — Tonic", description: "California Proposition 65 Warning for Tonic products" };

export default function Prop65Page() {
  return (
    <div className="max-w-3xl mx-auto px-4 sm:px-6 lg:px-8 py-16">
      <div className="copper-bar mb-4" />
      <h1 className="font-[var(--font-display)] text-4xl font-bold text-[var(--navy)] mb-2">Proposition 65 Warning</h1>
      <p className="text-sm text-[var(--text-muted)] mb-8">Last updated: July 30, 2026</p>
      <div className="prose-legal">
        <div className="bg-[var(--bg-secondary)] border-l-4 border-[var(--accent)] p-4 mb-6">
          <p className="font-medium text-[var(--text)]">WARNING: This product can expose you to chemicals including lead, which is known to the State of California to cause cancer and birth defects or other reproductive harm. For more information, visit <a href="https://www.p65warnings.ca.gov" className="link-underline text-[var(--accent)]" target="_blank" rel="noopener">www.P65Warnings.ca.gov</a>.</p>
        </div>
        <h2>1. What Is Proposition 65?</h2>
        <p>Proposition 65 is a California law that requires businesses to provide warnings about exposures to chemicals that the state has identified as causing cancer, birth defects, or other reproductive harm. The list includes over 900 chemicals, including lead, cadmium, and mercury.</p>
        <h2>2. Why Do We Display This Warning?</h2>
        <p>Some of our products contain naturally occurring minerals, herbs, or other compounds that may include trace amounts of lead or other listed chemicals. This is common in plant-based supplements and beverages sourced from soil-grown ingredients.</p>
        <h2>3. Which Products Have This Warning?</h2>
        <p>Products that may contain detectable levels of listed chemicals include: mushroom-based products (soil-grown fungi), adaptogen herbs (ashwagandha, rhodiola), collagen products (bovine-sourced), and electrolyte products (mineral-sourced).</p>
        <h2>4. Lead in Natural Products</h2>
        <p>Lead occurs naturally in soil and can be absorbed by plants. Even organic, sustainably-sourced herbs may contain trace amounts. Our products are tested to ensure lead levels are below safe consumption thresholds established by the FDA and WHO.</p>
        <h2>5. Dietary Supplement Safety</h2>
        <p>All products comply with FDA Current Good Manufacturing Practices (cGMP) for dietary supplements. Third-party testing verifies heavy metal content is below established safety limits.</p>
        <h2>6. California's Strict Standards</h2>
        <p>Proposition 65 sets thresholds that are significantly stricter than federal and international standards. A Prop 65 warning does not mean a product is unsafe — it means the chemical exposure exceeds California's conservative threshold, which can be up to 1,000 times lower than FDA safety limits.</p>
        <h2>7. More Information</h2>
        <p>For the full list of Proposition 65 chemicals, visit the California Office of Environmental Health Hazard Assessment (OEHHA) at <a href="https://www.p65warnings.ca.gov" className="link-underline text-[var(--accent)]" target="_blank" rel="noopener">www.P65Warnings.ca.gov</a>.</p>
        <h2>8. Contact</h2>
        <p>Questions about Prop 65 and our products? Contact us at {siteConfig.email} or {siteConfig.phone}.</p>
        <p className="text-sm text-[var(--text-muted)] mt-8">See also: <a href="/privacy" className="link-underline text-[var(--accent)]">Privacy Policy</a> | <a href="/terms" className="link-underline text-[var(--accent)]">Terms of Service</a> | <a href="/faq" className="link-underline text-[var(--accent)]">FAQ</a></p>
        <p className="text-sm text-[var(--text-muted)]">{siteConfig.legal.companyName} | {siteConfig.address.street}, {siteConfig.address.city}, {siteConfig.address.state} {siteConfig.address.zip}</p>
      </div>
    </div>
  );
}