import { NextRequest, NextResponse } from "next/server";
import { products } from "@/lib/data/products";

export async function GET(req: NextRequest) {
  const { searchParams } = new URL(req.url);
  const q = searchParams.get("q")?.toLowerCase() || "";
  const category = searchParams.get("category");
  if (!q) return NextResponse.json([]);
  let result = products.filter((p) =>
    p.title.toLowerCase().includes(q) ||
    p.description.toLowerCase().includes(q) ||
    p.tags.some((t) => t.toLowerCase().includes(q))
  );
  if (category && category !== "all") result = result.filter((p) => p.categorySlug === category);
  return NextResponse.json(result.slice(0, 50));
}