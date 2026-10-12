import { siteConfig } from "@/config/site";

export const metadata = { title: "Refund Policy — Vaylen Commerce", description: "Refund Policy for Vaylen Commerce functional beverages" };

export default function RefundPage() {
  return (
    <div className="max-w-3xl mx-auto px-4 sm:px-6 lg:px-8 py-16">
      <div className="copper-bar mb-4" />
      <h1 className="font-[var(--font-display)] text-4xl font-bold text-[var(--navy)] mb-2">Refund Policy</h1>
      <p className="text-sm text-[var(--text-muted)] mb-8">Last updated: September 14, 2026</p>
      <div className="prose-legal">
<h2>Payment and refunds</h2><p>Review your order before submitting payment. Verified refunds are recorded against your order; bank processing and funds availability may take additional time.</p><h2>Purchase-related questions</h2><p>If you have a refund question about a purchase, email <a href={`mailto:${siteConfig.email}`}>{siteConfig.email}</a> with your purchase reference and the issue. Do not send card numbers or security codes.</p><h2>Refund handling</h2><p>Any applicable refund method, eligibility, and processing time must be confirmed for the purchase. Automated refunds, store credit, gift cards, and subscription billing are not currently available through this website.</p>
      </div>
    </div>
  );
}