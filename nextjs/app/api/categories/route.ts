import { NextResponse } from "next/server";
import { products } from "@/lib/data/products";
import { categories } from "@/config/site";

export async function GET() {
  const counts: Record<string, number> = {};
  for (const p of products) { counts[p.categorySlug] = (counts[p.categorySlug] || 0) + 1; }
  return NextResponse.json(categories.map((c) => ({ ...c, count: counts[c.slug] || 0 })));
}