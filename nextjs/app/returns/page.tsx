import { siteConfig } from "@/config/site";

export const metadata = { title: "Returns Policy — Vaylen Commerce", description: "Returns Policy for Vaylen Commerce functional beverages" };

export default function ReturnsPage() {
  return (
    <div className="max-w-3xl mx-auto px-4 sm:px-6 lg:px-8 py-16">
      <div className="copper-bar mb-4" />
      <h1 className="font-[var(--font-display)] text-4xl font-bold text-[var(--navy)] mb-2">Returns Policy</h1>
      <p className="text-sm text-[var(--text-muted)] mb-8">Last updated: September 14, 2026</p>
      <div className="prose-legal">
<h2>Current checkout status</h2><p>Please contact support with your order reference before returning a product. Reviewing checkout alone does not confirm a purchase.</p><h2>Return questions</h2><p>For a purchase-related concern, email <a href={`mailto:${siteConfig.email}`}>{siteConfig.email}</a> with the product name, purchase reference if applicable, and the issue. Contact us before sending a package; the listed business address is not a confirmed returns destination.</p><h2>Return terms</h2><p>Eligibility, return instructions, shipping costs, and processing times will be provided for the applicable purchase. We do not currently offer subscription returns or an automated return-label service.</p>
      </div>
    </div>
  );
}