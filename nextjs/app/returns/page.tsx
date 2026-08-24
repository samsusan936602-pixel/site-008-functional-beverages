import { siteConfig } from "@/config/site";

export const metadata = { title: "Returns Policy — Tonic", description: "Returns Policy for Tonic functional beverages" };

export default function ReturnsPage() {
  return (
    <div className="max-w-3xl mx-auto px-4 sm:px-6 lg:px-8 py-16">
      <div className="copper-bar mb-4" />
      <h1 className="font-[var(--font-display)] text-4xl font-bold text-[var(--navy)] mb-2">Returns Policy</h1>
      <p className="text-sm text-[var(--text-muted)] mb-8">Last updated: July 30, 2026</p>
      <div className="prose-legal">
        <h2>1. Return Window</h2>
        <p>You may return unopened products within {siteConfig.returnsWindowDays} days of delivery for a full refund. Opened products may be returned if defective or damaged.</p>
        <h2>2. Non-Returnable Items</h2>
        <p>Products marked as final sale, subscription orders after the first delivery, and products more than 50% consumed are not eligible for return.</p>
        <h2>3. How to Initiate a Return</h2>
        <p>Email {siteConfig.email} with your order number and reason for return. We will send a return shipping label within 24 hours.</p>
        <h2>4. Return Shipping Labels</h2>
        <p>We provide prepaid return labels for defective or damaged products. For customer-initiated returns (change of mind), return shipping costs are deducted from the refund amount.</p>
        <h2>5. Exchanges</h2>
        <p>To exchange a product, return the original item and place a new order for the desired product. Exchange orders are processed as separate transactions.</p>
        <h2>6. High-Value Returns ($500+)</h2>
        <p>Orders valued at $500 or more require return authorization and may be subject to a restocking fee of up to 15%. Return shipping must use insured and trackable methods.</p>
        <h2>7. Insurance for Returns</h2>
        <p>We recommend insuring return packages valued over $100. We are not responsible for packages lost in transit to us.</p>
        <h2>8. Damaged or Defective Products</h2>
        <p>If a product arrives damaged or defective, contact us within 48 hours with photos. We will send a replacement or issue a full refund, including return shipping costs.</p>
        <h2>9. Refund Processing</h2>
        <p>Refunds are processed within 5 business days of receiving the returned product. Funds may take 3-5 additional business days to appear in your account. See our <a href="/refund" className="link-underline text-[var(--accent)]">Refund Policy</a> for details.</p>
        <h2>10. Subscription Returns</h2>
        <p>First subscription orders are eligible for return under the standard return window. Subsequent subscription orders are non-returnable but can be canceled at any time.</p>
        <p className="text-sm text-[var(--text-muted)] mt-8">See also: <a href="/refund" className="link-underline text-[var(--accent)]">Refund Policy</a> | <a href="/shipping" className="link-underline text-[var(--accent)]">Shipping Policy</a> | <a href="/terms" className="link-underline text-[var(--accent)]">Terms of Service</a> | <a href="/warranty" className="link-underline text-[var(--accent)]">Warranty</a></p>
        <p className="text-sm text-[var(--text-muted)]">{siteConfig.legal.companyName} | {siteConfig.address.street}, {siteConfig.address.city}, {siteConfig.address.state} {siteConfig.address.zip}</p>
      </div>
    </div>
  );
}