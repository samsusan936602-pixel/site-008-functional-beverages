import { siteConfig } from "@/config/site";

export const metadata = { title: "Serving Guide — Tonic", description: "How to prepare and dose functional beverages" };

export default function ServingGuidePage() {
  return (
    <div className="max-w-3xl mx-auto px-4 sm:px-6 lg:px-8 py-16">
      <div className="copper-bar mb-4" />
      <h1 className="font-[var(--font-display)] text-4xl font-bold text-[var(--navy)] mb-2">Serving Guide</h1>
      <p className="text-sm text-[var(--text-muted)] mb-8">How to prepare and dose our functional beverages</p>
      <div className="prose-legal">
        <h2>Electrolyte &amp; Hydration</h2>
        <p><strong>Preparation:</strong> Mix 1 stick or scoop into 12-16 oz of cold water. Stir or shake until dissolved.</p>
        <p><strong>Timing:</strong> 30 minutes before or during exercise. Can be consumed throughout the day for general hydration.</p>
        <p><strong>Max servings/day:</strong> 4-6 servings. Each serving contains ~1000mg sodium — adjust based on activity level and climate.</p>
        <p><strong>Best paired with:</strong> Carbohydrate intake for endurance sessions over 60 minutes.</p>

        <h2>Adaptogen Lattes</h2>
        <p><strong>Preparation:</strong> Whisk 1 tbsp into 8 oz of hot water or your preferred milk (oat, almond, coconut). For iced versions, dissolve in a small amount of hot water first, then pour over ice.</p>
        <p><strong>Timing:</strong> Morning for energy-focused blends, evening for calming blends (ashwagandha, holy basil). Avoid adaptogen lattes within 2 hours of bedtime unless specifically formulated for sleep.</p>
        <p><strong>Max servings/day:</strong> 2-3 servings. Adaptogens build cumulative effects over 2-4 weeks of consistent use.</p>

        <h2>Collagen &amp; Beauty Drinks</h2>
        <p><strong>Preparation:</strong> Mix 1 scoop into 8-12 oz of water, juice, or smoothie. Unflavored collagen dissolves best in cold liquids; flavored varieties work well in warm water.</p>
        <p><strong>Timing:</strong> Anytime. Many users prefer morning on an empty stomach for optimal absorption. Consistent daily intake produces visible results in 4-8 weeks.</p>
        <p><strong>Max servings/day:</strong> 1-2 servings (10-20g collagen peptides). Higher doses do not increase benefits proportionally.</p>

        <h2>Mushroom &amp; Wellness Coffee</h2>
        <p><strong>Preparation:</strong> Mix 1 tsp or 1 stick into 8 oz of hot water. For a creamier drink, add milk or MCT oil. Mushroom coffee can be prepared in a French press, pour-over, or espresso machine depending on format.</p>
        <p><strong>Timing:</strong> Morning or early afternoon. Contains 50mg caffeine per serving (about half a regular coffee). Avoid within 6 hours of bedtime.</p>
        <p><strong>Max servings/day:</strong> 2-3 servings. Beta-glucan absorption is optimal with food.</p>

        <h2>Energy &amp; Performance</h2>
        <p><strong>Preparation:</strong> Mix 1 scoop into 10-12 oz of cold water 20-30 minutes before training. For sustained energy during long sessions, sip throughout.</p>
        <p><strong>Timing:</strong> 20-30 minutes pre-workout. Effects last 2-4 hours depending on caffeine sensitivity and body weight.</p>
        <p><strong>Max servings/day:</strong> 2 servings. Total daily caffeine intake should not exceed 400mg (FDA guideline). Each serving contains ~150mg caffeine.</p>

        <h2>Gut Health &amp; Probiotics</h2>
        <p><strong>Preparation:</strong> Drink straight from the bottle (ready-to-drink) or mix 1 scoop of powder into 8 oz of room-temperature water. Hot liquids kill probiotic cultures — always use cold or room-temperature liquids.</p>
        <p><strong>Timing:</strong> Morning on an empty stomach, or 30 minutes before meals. Probiotic survival is highest when stomach acid is lowest.</p>
        <p><strong>Max servings/day:</strong> 1-2 servings. Excessive probiotic intake can cause temporary bloating.</p>

        <h2>General Guidelines</h2>
        <ul className="list-disc pl-6 mb-4">
          <li>Start with the recommended serving size. Individual tolerance varies.</li>
          <li>Stay hydrated — functional beverages work best with adequate water intake.</li>
          <li>Store in a cool, dry place. Refrigerate ready-to-drink products after opening.</li>
          <li>Consult your healthcare provider before combining products or using with medications.</li>
          <li>Discontinue use if you experience adverse reactions.</li>
        </ul>

        <h2>Stacking Products</h2>
        <p>Some products can be safely combined (e.g., electrolytes + collagen, or adaptogen lattes + mushroom coffee). Avoid stacking multiple caffeinated products in the same serving. Total daily caffeine from all sources should stay under 400mg.</p>

        <p className="text-sm text-[var(--text-muted)] mt-8">See also: <a href="/faq" className="link-underline text-[var(--accent)]">FAQ</a> | <a href="/contact" className="link-underline text-[var(--accent)]">Contact Us</a> | <a href="/prop65" className="link-underline text-[var(--accent)]">Prop 65 Warning</a></p>
        <p className="text-sm text-[var(--text-muted)]">{siteConfig.legal.companyName} | {siteConfig.address.street}, {siteConfig.address.city}, {siteConfig.address.state} {siteConfig.address.zip}</p>
      </div>
    </div>
  );
}