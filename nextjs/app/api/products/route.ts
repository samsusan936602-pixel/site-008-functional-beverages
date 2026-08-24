import { NextRequest, NextResponse } from "next/server";
import { products } from "@/lib/data/products";

export async function GET(req: NextRequest) {
  const { searchParams } = new URL(req.url);
  const id = searchParams.get("id");
  const sort = searchParams.get("sort");
  const category = searchParams.get("category");
  const limit = searchParams.get("limit");

  let result = [...products];

  if (id) {
    const p = products.find((p) => p.id === id || p.slug === id);
    return NextResponse.json(p ? [p] : []);
  }
  if (category) result = result.filter((p) => p.categorySlug === category);
  if (sort === "price-low") result.sort((a, b) => a.price - b.price);
  else if (sort === "price-high") result.sort((a, b) => b.price - a.price);
  else if (sort === "rating") result.sort((a, b) => b.rating - a.rating);
  if (limit) result = result.slice(0, parseInt(limit, 10));

  return NextResponse.json(result);
}