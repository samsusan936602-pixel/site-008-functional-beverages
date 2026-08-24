import { siteConfig } from "@/config/site";

export const metadata = { title: "Refund Policy — Tonic", description: "Refund Policy for Tonic functional beverages" };

export default function RefundPage() {
  return (
    <div className="max-w-3xl mx-auto px-4 sm:px-6 lg:px-8 py-16">
      <div className="copper-bar mb-4" />
      <h1 className="font-[var(--font-display)] text-4xl font-bold text-[var(--navy)] mb-2">Refund Policy</h1>
      <p className="text-sm text-[var(--text-muted)] mb-8">Last updated: July 30, 2026</p>
      <div className="prose-legal">
        <h2>1. Refund Eligibility</h2>
        <p>Refunds are issued for returns made within {siteConfig.returnsWindowDays} days of delivery, for products that are unopened, undamaged, and in original packaging. See our <a href="/returns" className="link-underline text-[var(--accent)]">Returns Policy</a>.</p>
        <h2>2. Refund Method</h2>
        <p>Refunds are issued to the original payment method. If the original method is unavailable, store credit will be issued.</p>
        <h2>3. Full Refunds</h2>
        <p>Full refunds are issued for: defective products, damaged products reported within 48 hours, orders canceled before shipment, and our errors.</p>
        <h2>4. Partial Refunds</h2>
        <p>Partial refunds may be issued for: products returned with missing packaging (up to 25% deduction), products returned after the window but within 14 days (50% deduction), and orders returned with missing items.</p>
        <h2>5. Exchange Price Differences</h2>
        <p>If exchanging for a higher-priced product, you pay the difference. If exchanging for a lower-priced product, we refund the difference.</p>
        <h2>6. Order Cancellations</h2>
        <p>Orders canceled within 2 hours of placement receive a full refund. Orders canceled after 2 hours but before shipment receive a full refund minus a ${5} processing fee. Orders that have shipped cannot be canceled but can be returned.</p>
        <h2>7. Non-Refundable Items</h2>
        <p>Non-refundable items include: subscription orders after the first delivery, products more than 50% consumed, products returned outside the {siteConfig.returnsWindowDays}-day window, and gift cards.</p>
        <h2>8. Refund Timeline</h2>
        <p>Refunds are processed within 5 business days of receiving the returned product. Credit card refunds may take 3-5 additional business days. PayPal refunds are typically instant.</p>
        <h2>9. Subscription Refunds</h2>
        <p>Subscription orders can be canceled at any time. Cancellations take effect before the next billing cycle. Already-shipped subscription orders are non-refundable but can be returned under the standard policy.</p>
        <h2>10. Dispute Resolution</h2>
        <p>If you disagree with a refund decision, contact {siteConfig.email}. Unresolved disputes are subject to the arbitration clause in our <a href="/terms" className="link-underline text-[var(--accent)]">Terms of Service</a>.</p>
        <p className="text-sm text-[var(--text-muted)] mt-8">See also: <a href="/returns" className="link-underline text-[var(--accent)]">Returns Policy</a> | <a href="/shipping" className="link-underline text-[var(--accent)]">Shipping Policy</a> | <a href="/terms" className="link-underline text-[var(--accent)]">Terms of Service</a></p>
        <p className="text-sm text-[var(--text-muted)]">{siteConfig.legal.companyName} | {siteConfig.address.street}, {siteConfig.address.city}, {siteConfig.address.state} {siteConfig.address.zip}</p>
      </div>
    </div>
  );
}