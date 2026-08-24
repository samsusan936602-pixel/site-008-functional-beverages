import { siteConfig } from "@/config/site";

export const metadata = { title: "Shipping Policy — Tonic", description: "Shipping Policy for Tonic functional beverages" };

export default function ShippingPage() {
  return (
    <div className="max-w-3xl mx-auto px-4 sm:px-6 lg:px-8 py-16">
      <div className="copper-bar mb-4" />
      <h1 className="font-[var(--font-display)] text-4xl font-bold text-[var(--navy)] mb-2">Shipping Policy</h1>
      <p className="text-sm text-[var(--text-muted)] mb-8">Last updated: July 30, 2026</p>
      <div className="prose-legal">
        <h2>1. Shipping Region</h2>
        <p>We ship to all 50 United States, including Alaska, Hawaii, PO Boxes, and APO/FPO military addresses. We do not ship internationally.</p>
        <h2>2. Processing Time</h2>
        <p>Orders are processed within 1-2 business days (Monday-Friday, excluding holidays). Orders placed after 12 PM ET Friday or on weekends ship the following Monday.</p>
        <h2>3. Shipping Methods and Rates</h2>
        <p>Standard (3-5 business days): ${siteConfig.shipping.standardRate} — Free on orders over ${siteConfig.shipping.freeThreshold}.<br />Expedited (2 business days): ${siteConfig.shipping.expeditedRate}.<br />Overnight (1 business day): ${siteConfig.shipping.overnightRate}. Orders must be placed before 12 PM ET for same-day processing.</p>
        <h2>4. PO Box and APO/FPO</h2>
        <p>PO Box deliveries ship via USPS Priority Mail. APO/FPO addresses may require additional processing time (7-14 business days). We cannot ship to freight forwarders.</p>
        <h2>5. Alaska and Hawaii</h2>
        <p>Shipments to Alaska and Hawaii incur an additional ${10} surcharge for standard shipping. Expedited and overnight options may not be available for all ZIP codes in AK/HI.</p>
        <h2>6. Order Tracking</h2>
        <p>Once your order ships, you will receive an email with a tracking number. Track your order through the carrier's website. Allow 24 hours for tracking to update.</p>
        <h2>7. Lost or Delayed Packages</h2>
        <p>We are not responsible for carrier delays caused by weather, customs, or other events beyond our control. If a package is lost in transit, contact us within 30 days of the ship date. We will file a claim with the carrier and resend or refund at our discretion.</p>
        <h2>8. Damaged Packages</h2>
        <p>If your package arrives damaged, take photos and contact us within 48 hours. We will send a replacement or issue a refund. Do not return damaged products without authorization.</p>
        <h2>9. Incorrect Address</h2>
        <p>If you provide an incorrect shipping address, contact us immediately. If the package has not shipped, we will update the address. If it has shipped, we are not responsible for misdirected packages. Reshipment fees may apply.</p>
        <h2>10. Duties and Taxes</h2>
        <p>All shipments within the United States are free of import duties. State and local sales tax is collected where applicable.</p>
        <h2>11. Carrier Delays Disclaimer</h2>
        <p>Estimated delivery times are not guaranteed. We are not liable for delays caused by carriers, weather, natural disasters, holidays, or other events beyond our control.</p>
        <p className="text-sm text-[var(--text-muted)] mt-8">See also: <a href="/returns" className="link-underline text-[var(--accent)]">Returns</a> | <a href="/refund" className="link-underline text-[var(--accent)]">Refund Policy</a> | <a href="/terms" className="link-underline text-[var(--accent)]">Terms of Service</a></p>
        <p className="text-sm text-[var(--text-muted)]">{siteConfig.legal.companyName} | {siteConfig.address.street}, {siteConfig.address.city}, {siteConfig.address.state} {siteConfig.address.zip}</p>
      </div>
    </div>
  );
}