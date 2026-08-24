import { Product } from "./types";

export async function fetchProducts(params?: { id?: string; sort?: string; category?: string; limit?: number }): Promise<Product[]> {
  const query = new URLSearchParams();
  if (params?.id) query.set("id", params.id);
  if (params?.sort) query.set("sort", params.sort);
  if (params?.category) query.set("category", params.category);
  if (params?.limit) query.set("limit", String(params.limit));
  const res = await fetch(`/api/products?${query.toString()}`);
  if (!res.ok) throw new Error("Failed to fetch products");
  return res.json();
}

export async function fetchCategories() {
  const res = await fetch("/api/categories");
  if (!res.ok) throw new Error("Failed to fetch categories");
  return res.json();
}