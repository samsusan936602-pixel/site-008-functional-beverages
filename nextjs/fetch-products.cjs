#!/usr/bin/env node
/**
 * SITE-008 Functional Beverages — Shopify product fetcher
 * 7+ stores, 2.5s delay, 3 retries, category matching
 */
const fs = require("fs");
const path = require("path");

const STORES = [
  "drinkolipop.com",
  "drinkpoppi.com",
  "drinkbrez.com",
  "kencko.com",
  "vitalproteins.com",
  "ritual.com",
];

const CATEGORIES = {
  "electrolyte-hydration": ["electrolyte", "hydration", "hydrate", "mineral", "salt", "lmnt", "liquid death", "sodium", "potassium", "magnesium"],
  "adaptogen-lattes": ["adaptogen", "latte", "ashwagandha", "stress", "calm", "recess", "blend", "matcha", "turmeric", "golden"],
  "collagen-beauty": ["collagen", "beauty", "peptide", "marine", "skin", "hair", "nail", "vital proteins"],
  "mushroom-wellness": ["mushroom", "lion", "chaga", "reishi", "cordyceps", "decaf", "alternative brew", "fungi", "myco"],
  "energy-performance": ["energy", "performance", "pre-workout", "caffeine", "green tea", "matcha energy", "guayusa", "yerba"],
  "gut-health": ["probiotic", "gut", "digestive", "fiber", "prebiotic", "kombucha", "poppi", "olipop", "ferment", "microbiome"],
};

const DELAY_MS = 2500;
const MAX_RETRIES = 3;

function sleep(ms) { return new Promise((r) => setTimeout(r, ms)); }

async function fetchWithRetry(url, retries = MAX_RETRIES) {
  for (let attempt = 1; attempt <= retries; attempt++) {
    try {
      const res = await fetch(url, { headers: { "User-Agent": "Mozilla/5.0 (compatible; TonicBot/1.0)" } });
      if (res.status === 429) {
        console.log(`  429 on attempt ${attempt}/${retries}, backing off...`);
        await sleep(DELAY_MS * attempt * 2);
        continue;
      }
      if (!res.ok) { console.log(`  HTTP ${res.status}`); return null; }
      const text = await res.text();
      if (text.startsWith("<") || !text.includes("{")) { console.log(`  Not JSON response`); return null; }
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
  let bestCat = null;
  let bestScore = 0;
  for (const [cat, keywords] of Object.entries(CATEGORIES)) {
    let score = 0;
    for (const kw of keywords) { if (text.includes(kw)) score++; }
    if (score > bestScore) { bestScore = score; bestCat = cat; }
  }
  return bestCat || "electrolyte-hydration";
}

function toProduct(raw, storeDomain) {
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
    title,
    slug: raw.handle || title.toLowerCase().replace(/[^a-z0-9]+/g, "-"),
    sku: "",
    description: (raw.body_html || "").replace(/<[^>]+>/g, "").trim().slice(0, 200) || `${title} — functional beverage.`,
    longDescription: (raw.body_html || "").replace(/<[^>]+>/g, "").trim() || `${title} — functional beverage.`,
    price,
    images: [...new Set(images)].slice(0, 5),
    category: categorySlug.split("-").map((w) => w.charAt(0).toUpperCase() + w.slice(1)).join(" "),
    categorySlug,
    tags,
    rating: 0,
    reviewCount: 0,
    variants,
    materials: [],
    specs: {},
    shippingInfo: "Ships within 1-2 business days. Free shipping on orders over $75.",
    returnsInfo: "7-day return window. See our Returns Policy for details.",
    reviews: [],
  };
}

async function main() {
  const allProducts = [];
  const seenIds = new Set();
  const seenSlugs = new Set();
  const seenImages = new Set();
  const perCategoryCount = {};
  const CAP_PER_CATEGORY = 30;

  for (const store of STORES) {
    const url = `https://${store}/products.json?limit=250&page=1`;
    console.log(`\nFetching: ${store}`);
    const data = await fetchWithRetry(url);
    if (!data || !data.products) { console.log(`  No products from ${store}`); continue; }
    console.log(`  Got ${data.products.length} raw products`);
    let added = 0;
    for (const raw of data.products) {
      if (seenIds.has(String(raw.id))) continue;
      const product = toProduct(raw, store);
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
    console.log(`  Added ${added} products (total: ${allProducts.length})`);
    console.log(`  Category counts: ${JSON.stringify(perCategoryCount)}`);
    await sleep(DELAY_MS);
  }

  // If we didn't get enough products, try writing what we have
  console.log(`\n=== FETCH COMPLETE ===`);
  console.log(`Total products: ${allProducts.length}`);
  console.log(`Category distribution: ${JSON.stringify(perCategoryCount, null, 2)}`);

  // Dedupe check
  const imgSet = new Set();
  let dupCount = 0;
  for (const p of allProducts) {
    for (const img of p.images) {
      if (imgSet.has(img)) { dupCount++; }
      else { imgSet.add(img); }
    }
  }
  console.log(`Image dupes: ${dupCount}`);

  // Write products.ts
  const tsContent = `import { Product } from "@/lib/api/types";\n\nexport const products: Product[] = ${JSON.stringify(allProducts, null, 2)};\n\nexport const allProducts = products;\n`;
  const outPath = path.join(__dirname, "lib", "data", "products.ts");
  fs.mkdirSync(path.dirname(outPath), { recursive: true });
  fs.writeFileSync(outPath, tsContent, "utf-8");
  console.log(`\nWritten to ${outPath}`);
}

main().catch((e) => { console.error("FATAL:", e); process.exit(1); });
