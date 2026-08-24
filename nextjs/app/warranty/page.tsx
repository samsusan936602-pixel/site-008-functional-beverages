import { siteConfig } from "@/config/site";

export const metadata = { title: "Warranty — Tonic", description: "Warranty Policy for Tonic functional beverages" };

export default function WarrantyPage() {
  return (
    <div className="max-w-3xl mx-auto px-4 sm:px-6 lg:px-8 py-16">
      <div className="copper-bar mb-4" />
      <h1 className="font-[var(--font-display)] text-4xl font-bold text-[var(--navy)] mb-2">Warranty</h1>
      <p className="text-sm text-[var(--text-muted)] mb-8">Last updated: July 30, 2026</p>
      <div className="prose-legal">
        <h2>1. Warranty Coverage</h2>
        <p>We warrant that products will be free from manufacturing defects and will match the label claims for ingredient potency and purity for 1 year from purchase date.</p>
        <h2>2. What Is Covered</h2>
        <p>Manufacturing defects, incorrect labeling, product contamination, and potency deviations exceeding 10% of label claim.</p>
        <h2>3. What Is Not Covered</h2>
        <p>Damage caused by improper storage, misuse, normal degradation after opening, products purchased from unauthorized resellers, and products past their expiration date.</p>
        <h2>4. Claim Process</h2>
        <p>Contact {siteConfig.email} with your order number, product name, and description of the issue. Include photos if applicable. We will review and respond within 5 business days.</p>
        <h2>5. Remedies</h2>
        <p>For valid warranty claims, we will: replace the product at no cost, issue a full refund, or issue store credit. The remedy is at our discretion.</p>
        <h2>6. Non-Transferable</h2>
        <p>This warranty is non-transferable and applies only to the original purchaser.</p>
        <h2>7. Third-Party Testing</h2>
        <p>All products are third-party tested for purity and potency. Test results are available upon request by emailing {siteConfig.email}.</p>
        <h2>8. Extended Warranty</h2>
        <p>Subscribe & Save customers receive an extended 90-day warranty on all subscription orders, for a total of 15 months of coverage.</p>
        <h2>9. Paid Repairs</h2>
        <p>Products outside the warranty period may be eligible for discounted replacement at 50% of retail price. Contact support for details.</p>
        <h2>10. Limitations</h2>
        <p>This warranty is in addition to, not a replacement for, statutory rights. See our <a href="/terms" className="link-underline text-[var(--accent)]">Terms of Service</a> for liability limitations.</p>
        <p className="text-sm text-[var(--text-muted)] mt-8">See also: <a href="/returns" className="link-underline text-[var(--accent)]">Returns</a> | <a href="/refund" className="link-underline text-[var(--accent)]">Refund Policy</a> | <a href="/terms" className="link-underline text-[var(--accent)]">Terms of Service</a></p>
        <p className="text-sm text-[var(--text-muted)]">{siteConfig.legal.companyName} | {siteConfig.address.street}, {siteConfig.address.city}, {siteConfig.address.state} {siteConfig.address.zip}</p>
      </div>
    </div>
  );
}