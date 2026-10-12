import { siteConfig } from "@/config/site";

export const metadata = { title: "Shipping Policy — Vaylen Commerce", description: "Shipping Policy for Vaylen Commerce functional beverages" };

export default function ShippingPage() {
  return (
    <div className="max-w-3xl mx-auto px-4 sm:px-6 lg:px-8 py-16">
      <div className="copper-bar mb-4" />
      <h1 className="font-[var(--font-display)] text-4xl font-bold text-[var(--navy)] mb-2">Shipping Policy</h1>
      <p className="text-sm text-[var(--text-muted)] mb-8">Last updated: September 14, 2026</p>
      <div className="prose-legal">
<h2>Current checkout status</h2><p>A shipment is not created by adding items to your cart. Orders require verified payment and fulfillment processing.</p><h2>Shipping estimates</h2><p>We ship to United States addresses. Standard shipping is $7.95, or free for orders of $75 or more. Checkout tax is $0.00. Contact support for delivery timing; payment confirmation is not a dispatch notification.</p><h2>Questions</h2><p>Contact <a href={`mailto:${siteConfig.email}`}>{siteConfig.email}</a> for shipping questions.</p>
      </div>
    </div>
  );
}