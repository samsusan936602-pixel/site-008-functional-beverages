#!/usr/bin/env node
/**
 * SITE-008 Round 2 — fetch from more stores to fill underfilled categories
 */
const fs = require("fs");
const path = require("path");

const STORES = [
  "foursigmatic.com",
  "mudwtr.com",
  "guayaki.com",
  "healthade.com",
  "drinktrade.com",
  "clevrblends.com",
  "moonjuice.com",
  "rasa.com",
  "kinbrothers.com",
  "deepsweettea.com",
  "fitmixer.com",
  "prodijee.com",
  "drinkmaple.com",
  "templeofadaptogens.com",
  "thebestbrew.com",
  "drinkharmless.com",
];

const CATEGORIES = {
  "electrolyte-hydration": ["electrolyte", "hydration", "hydrate", "mineral", "salt", "sodium", "potassium", "magnesium", "liquid death"],
  "adaptogen-lattes": ["adaptogen", "latte", "ashwagandha", "stress", "calm", "blend", "matcha", "turmeric", "golden", "recess", "moon juice", "clevr"],
  "collagen-beauty": ["collagen", "beauty", "peptide", "marine", "skin", "hair", "nail", "vital proteins"],
  "mushroom-wellness": ["mushroom", "lion", "chaga", "reishi", "cordyceps", "decaf", "alternative brew", "fungi", "myco", "mud", "four sigmatic"],
  "energy-performance": ["energy", "performance", "pre-workout", "caffeine", "green tea", "guayusa", "yerba", "guayaki", "matcha energy", "accelerate"],
  "gut-health": ["probiotic", "gut", "digestive", "fiber", "prebiotic", "kombucha", "poppi", "olipop", "ferment", "microbiome", "health-ade", "apple cider"],
};

const DELAY_MS = 2500;
const MAX_RETRIES = 3;
const CAP_PER_CATEGORY = 30;

function sleep(ms) { return new Promise((r) => setTimeout(r, ms)); }

async function fetchWithRetry(url, retries = MAX_RETRIES) {
  for (let attempt = 1; attempt <= retries; attempt++) {
    try {
      const res = await fetch(url, { headers: { "User-Agent": "Mozilla/5.0 (compatible; TonicBot/1.0)" } });
      if (res.status === 429) { console.log(`  429 attempt ${attempt}/${retries}`); await sleep(DELAY_MS * attempt * 2); continue; }
      if (!res.ok) { console.log(`  HTTP ${res.status}`); return null; }
      const text = await res.text();
      if (text.startsWith("<") || !text.includes("{")) { console.log(`  Not JSON`); return null; }
      return JSON.parse(text);
    } catch (e) {
      console.log(`  Error attempt ${attempt}: ${e.message}`);
      if (attempt < retries) await sleep(DELAY_MS * attempt);
    }
  }
  return null;
}

function categorizeProduct(title, tags, description) {
  const text = `${title} ${tags.join(" ")} ${description || ""}`.toLowerCase();
  let bestCat = null, bestScore = 0;
  for (const [cat, keywords] of Object.entries(CATEGORIES)) {
    let score = 0;
    for (const kw of keywords) { if (text.includes(kw)) score++; }
    if (score > bestScore) { bestScore = score; bestCat = cat; }
  }
  return bestCat || "energy-performance";
}

function toProduct(raw) {
  const title = raw.title?.trim();
  if (!title || title === "Default Title") return null;
  const price = Math.round(parseFloat(raw.variants?.[0]?.price || "0") * 100);
  if (price <= 0) return null;
  const images = (raw.images || []).map((img) => img.src).filter((u) => u?.includes("cdn.shopify.com"));
  if (images.length === 0) return null;
  const variants = (raw.variants || []).map((v) => ({
    id: String(v.id),
    title: v.title === "Default Title" ? "One Size" : v.title,
    price: Math.round(parseFloat(v.price || "0") * 100),
    available: v.available !== false,
  }));
  if (variants.length === 0) return null;
  const availableVariant = variants.find((v) => v.available);
  if (!availableVariant) return null;
  const rawTags = Array.isArray(raw.tags) ? raw.tags : (typeof raw.tags === "string" ? raw.tags.split(",") : []);
  const tags = rawTags.map((t) => String(t).trim()).filter(Boolean);
  const categorySlug = categorizeProduct(title, tags, raw.body_html || "");
  return {
    id: String(raw.id),
    title, slug: raw.handle || title.toLowerCase().replace(/[^a-z0-9]+/g, "-"),
    sku: "",
    description: (raw.body_html || "").replace(/<[^>]+>/g, "").trim().slice(0, 200) || `${title} — functional beverage.`,
    longDescription: (raw.body_html || "").replace(/<[^>]+>/g, "").trim() || `${title} — functional beverage.`,
    price, images: [...new Set(images)].slice(0, 5),
    category: categorySlug.split("-").map((w) => w.charAt(0).toUpperCase() + w.slice(1)).join(" "),
    categorySlug, tags, rating: 0, reviewCount: 0, variants, materials: [], specs: {},
    shippingInfo: "Ships within 1-2 business days. Free shipping on orders over $75.",
    returnsInfo: "7-day return window. See our Returns Policy for details.",
    reviews: [],
  };
}

async function main() {
  // Load existing products
  const productsPath = path.join(__dirname, "lib", "data", "products.ts");
  const content = fs.readFileSync(productsPath, "utf-8");
  const startMarker = "export const products: Product[] = [";
  const startIdx = content.indexOf(startMarker);
  const arrayStart = startIdx + startMarker.length;
  const allProductsIdx = content.indexOf("export const allProducts");
  const arrayEnd = content.lastIndexOf("];", allProductsIdx);
  const existingProducts = JSON.parse("[" + content.slice(arrayStart, arrayEnd) + "]");

  const allProducts = [...existingProducts];
  const seenIds = new Set(allProducts.map((p) => p.id));
  const seenSlugs = new Set(allProducts.map((p) => p.slug));
  const seenImages = new Set();
  for (const p of allProducts) { for (const img of p.images) seenImages.add(img); }
  
  const perCategoryCount = {};
  for (const p of allProducts) { perCategoryCount[p.categorySlug] = (perCategoryCount[p.categorySlug] || 0) + 1; }
  console.log(`Starting with ${allProducts.length} products`);
  console.log(`Existing categories: ${JSON.stringify(perCategoryCount)}`);

  for (const store of STORES) {
    const url = `https://${store}/products.json?limit=250&page=1`;
    console.log(`\nFetching: ${store}`);
    const data = await fetchWithRetry(url);
    if (!data || !data.products) { console.log(`  No products`); continue; }
    console.log(`  Got ${data.products.length} raw products`);
    let added = 0;
    for (const raw of data.products) {
      if (seenIds.has(String(raw.id))) continue;
      const product = toProduct(raw);
      if (!product) continue;
      if (seenSlugs.has(product.slug)) continue;
      const uniqueImages = product.images.filter((img) => !seenImages.has(img));
      if (uniqueImages.length === 0) continue;
      product.images = uniqueImages;
      uniqueImages.forEach((img) => seenImages.add(img));
      if ((perCategoryCount[product.categorySlug] || 0) >= CAP_PER_CATEGORY) continue;
      seenIds.add(product.id);
      seenSlugs.add(product.slug);
      perCategoryCount[product.categorySlug] = (perCategoryCount[product.categorySlug] || 0) + 1;
      allProducts.push(product);
      added++;
    }
    console.log(`  Added ${added} (total: ${allProducts.length})`);
    console.log(`  Categories: ${JSON.stringify(perCategoryCount)}`);
    await sleep(DELAY_MS);
  }

  console.log(`\n=== FETCH COMPLETE ===`);
  console.log(`Total products: ${allProducts.length}`);
  console.log(`Category distribution: ${JSON.stringify(perCategoryCount, null, 2)}`);

  // Enrich all products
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
  const VARIANT_REPLACEMENTS = { "Default Title": "One Size", "1 Count": "Single Pack", "12 Count": "12-Pack", "24 Count": "24-Pack", "30 Count": "30-Day Supply" };
  const CATEGORY_CODES = { "electrolyte-hydration": "ELC", "adaptogen-lattes": "ADP", "collagen-beauty": "COL", "mushroom-wellness": "MSH", "energy-performance": "NRG", "gut-health": "GUT" };
  
  const catCounters = {};
  for (const p of allProducts) {
    const code = CATEGORY_CODES[p.categorySlug] || "GEN";
    if (!catCounters[code]) catCounters[code] = 0;
    catCounters[code]++;
    p.sku = `TON-${code}-${String(catCounters[code]).padStart(4, "0")}`;
    p.materials = CATEGORY_MATERIALS[p.categorySlug] || ["Premium Ingredients"];
    p.specs = CATEGORY_SPECS[p.categorySlug] || {};
    for (const v of p.variants) {
      if (VARIANT_REPLACEMENTS[v.title]) v.title = VARIANT_REPLACEMENTS[v.title];
      else if (v.title === "Default Title") v.title = "One Size";
    }
  }

  const tsContent = `import { Product } from "@/lib/api/types";\n\nexport const products: Product[] = ${JSON.stringify(allProducts, null, 2)};\n\nexport const allProducts = products;\n`;
  fs.writeFileSync(productsPath, tsContent, "utf-8");
  console.log(`\nWritten ${allProducts.length} enriched products to ${productsPath}`);
}

main().catch((e) => { console.error("FATAL:", e); process.exit(1); });
