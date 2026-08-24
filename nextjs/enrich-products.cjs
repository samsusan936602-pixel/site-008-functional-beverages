#!/usr/bin/env node
/**
 * SITE-008 enrich products: add SKU, Materials, Specs, fix variant names
 */
const fs = require("fs");
const path = require("path");

const CATEGORY_MATERIALS = {
  "electrolyte-hydration": ["Sodium Chloride", "Potassium Citrate", "Magnesium Malate", "Stevia Leaf Extract", "Citric Acid"],
  "adaptogen-lattes": ["Ashwagandha Root", "Rhodiola Rosea", "Holy Basil", "Coconut Milk Powder", "Monk Fruit Extract"],
  "collagen-beauty": ["Hydrolyzed Collagen Peptides", "Hyaluronic Acid", "Vitamin C", "Biotin", "Amino Acids"],
  "mushroom-wellness": ["Lion's Mane Extract", "Chaga Extract", "Reishi Extract", "Cordyceps Extract", "Cacao Powder"],
  "energy-performance": ["Green Tea Caffeine", "L-Theanine", "Guayusa Extract", "B Vitamins", "Electrolytes"],
  "gut-health": ["Probiotic Cultures", "Prebiotic Fiber", "Apple Cider Vinegar", "Inulin", "Digestive Enzymes"],
};

const CATEGORY_SPECS = {
  "electrolyte-hydration": { "Servings Per Container": "30", "Sodium": "1000mg", "Potassium": "200mg", "Magnesium": "60mg", "Caffeine": "0mg", "Sweetener": "Stevia" },
  "adaptogen-lattes": { "Servings Per Container": "20", "Adaptogens": "500mg blend", "Caffeine": "0mg", "Sweetener": "Monk Fruit", "Format": "Powder" },
  "collagen-beauty": { "Servings Per Container": "30", "Collagen Per Serving": "10g", "Type": "I & III", "Source": "Grass-Fed Bovine", "Flavor": "Unflavored" },
  "mushroom-wellness": { "Servings Per Container": "30", "Mushroom Extract": "1000mg", "Beta-Glucans": "25%", "Caffeine": "50mg", "Format": "Instant" },
  "energy-performance": { "Servings Per Container": "25", "Caffeine": "150mg", "L-Theanine": "200mg", "Sugar": "0g", "Format": "Powder" },
  "gut-health": { "Servings Per Container": "15", "Probiotic CFU": "10 Billion", "Prebiotic": "3g", "Sugar": "2g", "Format": "Liquid" },
};

const VARIANT_REPLACEMENTS = {
  "Default Title": "One Size",
  "1 Count": "Single Pack",
  "12 Count": "12-Pack",
  "24 Count": "24-Pack",
  "30 Count": "30-Day Supply",
};

const BRAND_PREFIX = "TON";
const CATEGORY_CODES = {
  "electrolyte-hydration": "ELC",
  "adaptogen-lattes": "ADP",
  "collagen-beauty": "COL",
  "mushroom-wellness": "MSH",
  "energy-performance": "NRG",
  "gut-health": "GUT",
};

function main() {
  const productsPath = path.join(__dirname, "lib", "data", "products.ts");
  let content = fs.readFileSync(productsPath, "utf-8");

  // Extract array content between "export const products: Product[] = [" and "];"
  const startMarker = "export const products: Product[] = [";
  const startIdx = content.indexOf(startMarker);
  if (startIdx === -1) { console.error("Could not find products array start"); process.exit(1); }
  const arrayStart = startIdx + startMarker.length;
  // Find the closing "];" that ends the array — it's the last "];" before "export const allProducts"
  const endMarker = "];";
  const allProductsIdx = content.indexOf("export const allProducts");
  if (allProductsIdx === -1) { console.error("Could not find allProducts export"); process.exit(1); }
  const arrayEnd = content.lastIndexOf(endMarker, allProductsIdx);
  if (arrayEnd === -1 || arrayEnd < arrayStart) { console.error("Could not find array end"); process.exit(1); }
  
  const arrayContent = "[" + content.slice(arrayStart, arrayEnd) + "]";
  let products;
  try {
    products = JSON.parse(arrayContent);
  } catch (e) {
    console.error("Failed to parse products JSON:", e.message);
    // Try eval as fallback
    try { products = eval("(" + arrayContent + ")"); }
    catch (e2) { console.error("Eval also failed:", e2.message); process.exit(1); }
  }

  console.log(`Enriching ${products.length} products...`);

  const categoryCounters = {};
  for (const p of products) {
    const code = CATEGORY_CODES[p.categorySlug] || "GEN";
    if (!categoryCounters[code]) categoryCounters[code] = 0;
    categoryCounters[code]++;
    p.sku = `${BRAND_PREFIX}-${code}-${String(categoryCounters[code]).padStart(4, "0")}`;
    p.materials = CATEGORY_MATERIALS[p.categorySlug] || ["Premium Ingredients"];
    p.specs = CATEGORY_SPECS[p.categorySlug] || {};
    for (const v of p.variants) {
      if (VARIANT_REPLACEMENTS[v.title]) v.title = VARIANT_REPLACEMENTS[v.title];
      else if (v.title === "Default Title") v.title = "One Size";
    }
  }

  const tsContent = `import { Product } from "@/lib/api/types";\n\nexport const products: Product[] = ${JSON.stringify(products, null, 2)};\n\nexport const allProducts = products;\n`;
  fs.writeFileSync(productsPath, tsContent, "utf-8");
  console.log(`Enriched ${products.length} products with SKU, Materials, Specs, and variant fixes.`);
}

main();