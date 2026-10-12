import { siteConfig } from "@/config/site";

export const metadata = { title: "Warranty — Vaylen Commerce", description: "Warranty Policy for Vaylen Commerce functional beverages" };

export default function WarrantyPage() {
  return (
    <div className="max-w-3xl mx-auto px-4 sm:px-6 lg:px-8 py-16">
      <div className="copper-bar mb-4" />
      <h1 className="font-[var(--font-display)] text-4xl font-bold text-[var(--navy)] mb-2">Warranty</h1>
      <p className="text-sm text-[var(--text-muted)] mb-8">Last updated: September 14, 2026</p>
      <div className="prose-legal">
<h2>Current availability</h2><p>Vaylen Commerce does not currently offer a separate extended warranty, subscription warranty, potency guarantee, or discounted replacement program.</p><h2>Manufacturer information</h2><p>Any manufacturer warranty depends on that manufacturer’s current terms and the specific product. Check the packaging and manufacturer documentation for coverage and instructions. We do not assert that testing certificates are available for every catalog item.</p><h2>Product concerns</h2><p>For a product concern, email <a href={`mailto:${siteConfig.email}`}>{siteConfig.email}</a> with the product name, purchase reference if applicable, and a description of the issue. Do not include payment card details.</p>
      </div>
    </div>
  );
}