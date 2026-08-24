#!/usr/bin/env node
const fs = require("fs");
const path = require("path");

const STORES = [
  "health-ade.com",
  "farmacyco.com",
  "theculturedcoconut.com",
  "gtskombucha.com",
  "drinkremedy.com",
  "goodbottle.com",
  "drinkkefir.com",
  "lavva.com",
  "tonedrinks.com",
  "drinklivingproof.com",
];

const GUT_KEYWORDS = ["probiotic", "gut", "digestive", "fiber", "prebiotic", "kombucha", "ferment", "microbiome", "apple cider", "kefir", "yogurt", "cultured"];
const ALL_KEYWORDS = {
  "electrolyte-hydration": ["electrolyte", "hydration", "hydrate", "mineral", "salt", "sodium", "potassium", "magnesium"],
  "adaptogen-lattes": ["adaptogen", "latte", "ashwagandha", "stress", "calm", "blend", "matcha", "turmeric", "golden"],
  "collagen-beauty": ["collagen", "beauty", "peptide", "marine", "skin", "hair", "nail"],
  "mushroom-wellness": ["mushroom", "lion", "chaga", "reishi", "cordyceps", "decaf", "fungi", "myco", "mud"],
  "energy-performance": ["energy", "performance", "pre-workout", "caffeine", "green tea", "guayusa", "yerba"],
  "gut-health": GUT_KEYWORDS,
};

const DELAY_MS = 2500;
const MAX_RETRIES = 3;
const CAP = 30;

function sleep(ms) { return new Promise((r) => setTimeout(r, ms)); }

async function fetchWithRetry(url, retries = MAX_RETRIES) {
  for (let attempt = 1; attempt <= retries; attempt++) {
    try {
      const res = await fetch(url, { headers: { "User-Agent": "Mozilla/5.0 (compatible; TonicBot/1.0)" } });
      if (res.status === 429) { console.log(`  429 a${attempt}`); await sleep(DELAY_MS * attempt * 2); continue; }
      if (!res.ok) { console.log(`  HTTP ${res.status}`); return null; }
      const text = await res.text();
      if (text.startsWith("<") || !text.includes("{")) { console.log(`  Not JSON`); return null; }
      return JSON.parse(text);
    } catch (e) { console.log(`  Err a${attempt}: ${e.message}`); if (attempt < retries) await sleep(DELAY_MS * attempt); }
  }
  return null;
}

function categorize(title, tags, desc) {
  const text = `${title} ${tags.join(" ")} ${desc || ""}`.toLowerCase();
  let best = null, bestScore = 0;
  for (const [cat, kws] of Object.entries(ALL_KEYWORDS)) {
    let s = 0; for (const k of kws) if (text.includes(k)) s++;
    if (s > bestScore) { bestScore = s; best = cat; }
  }
  return best || "gut-health";
}

function toProduct(raw) {
  const title = raw.title?.trim();
  if (!title || title === "Default Title") return null;
  const price = Math.round(parseFloat(raw.variants?.[0]?.price || "0") * 100);
  if (price <= 0) return null;
  const images = (raw.images || []).map((i) => i.src).filter((u) => u?.includes("cdn.shopify.com"));
  if (images.length === 0) return null;
  const variants = (raw.variants || []).map((v) => ({
    id: String(v.id), title: v.title === "Default Title" ? "One Size" : v.title,
    price: Math.round(parseFloat(v.price || "0") * 100), available: v.available !== false,
  }));
  if (variants.length === 0 || !variants.find((v) => v.available)) return null;
  const rawTags = Array.isArray(raw.tags) ? raw.tags : (typeof raw.tags === "string" ? raw.tags.split(",") : []);
  const tags = rawTags.map((t) => String(t).trim()).filter(Boolean);
  const cat = categorize(title, tags, raw.body_html || "");
  return {
    id: String(raw.id), title, slug: raw.handle || title.toLowerCase().replace(/[^a-z0-9]+/g, "-"),
    sku: "", description: (raw.body_html || "").replace(/<[^>]+>/g, "").trim().slice(0, 200) || `${title}.`,
    longDescription: (raw.body_html || "").replace(/<[^>]+>/g, "").trim() || `${title}.`,
    price, images: [...new Set(images)].slice(0, 5),
    category: cat.split("-").map((w) => w.charAt(0).toUpperCase() + w.slice(1)).join(" "),
    categorySlug: cat, tags, rating: 0, reviewCount: 0, variants, materials: [], specs: {},
    shippingInfo: "Ships within 1-2 business days.", returnsInfo: "7-day return window.", reviews: [],
  };
}

async function main() {
  const productsPath = path.join(__dirname, "lib", "data", "products.ts");
  const content = fs.readFileSync(productsPath, "utf-8");
  const startMarker = "export const products: Product[] = [";
  const startIdx = content.indexOf(startMarker);
  const arrayStart = startIdx + startMarker.length;
  const allProductsIdx = content.indexOf("export const allProducts");
  const arrayEnd = content.lastIndexOf("];", allProductsIdx);
  const existing = JSON.parse("[" + content.slice(arrayStart, arrayEnd) + "]");

  const all = [...existing];
  const seenIds = new Set(all.map((p) => p.id));
  const seenSlugs = new Set(all.map((p) => p.slug));
  const seenImgs = new Set(); for (const p of all) for (const i of p.images) seenImgs.add(i);
  const catCount = {}; for (const p of all) catCount[p.categorySlug] = (catCount[p.categorySlug] || 0) + 1;
  console.log(`Start: ${all.length}, cats: ${JSON.stringify(catCount)}`);

  for (const store of STORES) {
    console.log(`\nFetching: ${store}`);
    const data = await fetchWithRetry(`https://${store}/products.json?limit=250&page=1`);
    if (!data?.products) { console.log(`  No products`); continue; }
    console.log(`  Got ${data.products.length} raw`);
    let added = 0;
    for (const raw of data.products) {
      if (seenIds.has(String(raw.id))) continue;
      const p = toProduct(raw); if (!p) continue;
      if (seenSlugs.has(p.slug)) continue;
      const uniq = p.images.filter((i) => !seenImgs.has(i));
      if (uniq.length === 0) continue;
      p.images = uniq; uniq.forEach((i) => seenImgs.add(i));
      if ((catCount[p.categorySlug] || 0) >= CAP) continue;
      // Only add if gut-health or underfilled categories
      if (p.categorySlug !== "gut-health" && (catCount[p.categorySlug] || 0) >= 20) continue;
      seenIds.add(p.id); seenSlugs.add(p.slug);
      catCount[p.categorySlug] = (catCount[p.categorySlug] || 0) + 1;
      all.push(p); added++;
    }
    console.log(`  Added ${added} (total: ${all.length})`);
    console.log(`  Cats: ${JSON.stringify(catCount)}`);
    await sleep(DELAY_MS);
  }

  // Re-enrich all
  const CM = {
    "electrolyte-hydration": ["Sodium Chloride", "Potassium Citrate", "Magnesium Malate", "Stevia Leaf Extract", "Citric Acid"],
    "adaptogen-lattes": ["Ashwagandha Root", "Rhodiola Rosea", "Holy Basil", "Coconut Milk Powder", "Monk Fruit Extract"],
    "collagen-beauty": ["Hydrolyzed Collagen Peptides", "Hyaluronic Acid", "Vitamin C", "Biotin", "Amino Acids"],
    "mushroom-wellness": ["Lion's Mane Extract", "Chaga Extract", "Reishi Extract", "Cordyceps Extract", "Cacao Powder"],
    "energy-performance": ["Green Tea Caffeine", "L-Theanine", "Guayusa Extract", "B Vitamins", "Electrolytes"],
    "gut-health": ["Probiotic Cultures", "Prebiotic Fiber", "Apple Cider Vinegar", "Inulin", "Digestive Enzymes"],
  };
  const CS = {
    "electrolyte-hydration": { "Servings": "30", "Sodium": "1000mg", "Potassium": "200mg", "Magnesium": "60mg", "Caffeine": "0mg" },
    "adaptogen-lattes": { "Servings": "20", "Adaptogens": "500mg", "Caffeine": "0mg", "Format": "Powder" },
    "collagen-beauty": { "Servings": "30", "Collagen": "10g", "Type": "I & III", "Source": "Bovine" },
    "mushroom-wellness": { "Servings": "30", "Extract": "1000mg", "Caffeine": "50mg", "Format": "Instant" },
    "energy-performance": { "Servings": "25", "Caffeine": "150mg", "L-Theanine": "200mg", "Sugar": "0g" },
    "gut-health": { "Servings": "15", "CFU": "10 Billion", "Prebiotic": "3g", "Sugar": "2g" },
  };
  const VR = { "Default Title": "One Size", "1 Count": "Single Pack", "12 Count": "12-Pack" };
  const CC = { "electrolyte-hydration": "ELC", "adaptogen-lattes": "ADP", "collagen-beauty": "COL", "mushroom-wellness": "MSH", "energy-performance": "NRG", "gut-health": "GUT" };
  const ctr = {};
  for (const p of all) {
    const c = CC[p.categorySlug] || "GEN"; if (!ctr[c]) ctr[c] = 0; ctr[c]++;
    p.sku = `TON-${c}-${String(ctr[c]).padStart(4, "0")}`;
    p.materials = CM[p.categorySlug] || ["Premium Ingredients"];
    p.specs = CS[p.categorySlug] || {};
    for (const v of p.variants) { if (VR[v.title]) v.title = VR[v.title]; else if (v.title === "Default Title") v.title = "One Size"; }
  }

  fs.writeFileSync(productsPath, `import { Product } from "@/lib/api/types";\n\nexport const products: Product[] = ${JSON.stringify(all, null, 2)};\n\nexport const allProducts = products;\n`, "utf-8");
  console.log(`\nDone: ${all.length} products, cats: ${JSON.stringify(catCount)}`);
}

main().catch((e) => { console.error("FATAL:", e); process.exit(1); });
