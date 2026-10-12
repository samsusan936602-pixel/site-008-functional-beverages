import { siteConfig } from "@/config/site";

export const metadata = { title: "Serving Guide — Vaylen Commerce", description: "Product-label and preparation guidance" };

export default function ServingGuidePage() {
  return (
    <div className="max-w-3xl mx-auto px-4 sm:px-6 lg:px-8 py-16">
      <div className="copper-bar mb-4" />
      <h1 className="font-[var(--font-display)] text-4xl font-bold text-[var(--navy)] mb-2">Serving Guide</h1>
      <p className="text-sm text-[var(--text-muted)] mb-8">Read the manufacturer’s current preparation and serving instructions</p>
      <div className="prose-legal">
<h2>Start with the product label</h2><p>Serving sizes, preparation methods, and storage instructions differ by product and formulation. Follow the manufacturer’s current packaging rather than a category-wide dose or mixing ratio.</p><h2>Before preparing a drink</h2><p>Check the ingredient and allergen list, serving size, recommended liquid and temperature, storage directions, and any warnings. A scoop, stick, or bottle is not a standard dose across brands.</p><h2>Ingredients and amounts</h2><p>Caffeine, sodium, and other ingredient amounts vary. We have not verified a single dose or maximum daily serving count that applies to every product in a category.</p><h2>Combining products</h2><p>This guide does not establish that products are safe to combine or promise particular health results. For questions about suitability, medications, or combining products, consult a qualified healthcare professional.</p><h2>Need product-specific information?</h2><p>Refer to the manufacturer’s current label or contact <a href={`mailto:${siteConfig.email}`}>{siteConfig.email}</a> with the product name.</p>
      </div>
    </div>
  );
}