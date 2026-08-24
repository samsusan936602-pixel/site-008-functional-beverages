"use client";
import { Suspense, useMemo } from "react";
import { useSearchParams } from "next/navigation";
import Link from "next/link";
import { ProductCard } from "@/components/product/ProductCard";
import { products } from "@/lib/data/products";
import { categories } from "@/config/site";
import { SlidersHorizontal } from "lucide-react";
import { useState } from "react";

function ShopContent() {
  const searchParams = useSearchParams();
  const activeCat = searchParams.get("cat") || "all";
  const [sort, setSort] = useState("featured");

  const filtered = useMemo(() => {
    let result = activeCat === "all" ? [...products] : products.filter((p) => p.categorySlug === activeCat);
    if (sort === "price-low") result.sort((a, b) => a.price - b.price);
    else if (sort === "price-high") result.sort((a, b) => b.price - a.price);
    else if (sort === "rating") result.sort((a, b) => b.rating - a.rating);
    return result;
  }, [activeCat, sort]);

  return (
    <>
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 py-8">
        <nav className="text-sm text-[var(--text-muted)] mb-4">
          <Link href="/" className="hover:text-[var(--accent)]">Home</Link> / <span className="text-[var(--text)]">{activeCat === "all" ? "Shop All" : categories.find((c) => c.slug === activeCat)?.name}</span>
        </nav>
        <h1 className="font-[var(--font-display)] text-4xl font-bold text-[var(--navy)] mb-2">{activeCat === "all" ? "Shop All" : categories.find((c) => c.slug === activeCat)?.name}</h1>
        <p className="text-[var(--text-secondary)] mb-8">{activeCat === "all" ? "Browse our full collection of functional beverages" : categories.find((c) => c.slug === activeCat)?.description}</p>
      </div>
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 pb-16">
        <div className="flex flex-wrap gap-2 mb-6">
          <Link href="/shop" className={`px-4 py-2 rounded-full text-sm font-medium transition-colors ${activeCat === "all" ? "bg-[var(--navy)] text-white" : "bg-[var(--surface)] border border-[var(--border)] text-[var(--text-secondary)] hover:border-[var(--accent)]"}`}>All</Link>
          {categories.map((cat) => (
            <Link key={cat.id} href={`/shop?cat=${cat.slug}`} className={`px-4 py-2 rounded-full text-sm font-medium transition-colors ${activeCat === cat.slug ? "bg-[var(--navy)] text-white" : "bg-[var(--surface)] border border-[var(--border)] text-[var(--text-secondary)] hover:border-[var(--accent)]"}`}>{cat.name}</Link>
          ))}
        </div>
        <div className="flex items-center justify-between mb-6">
          <p className="text-sm text-[var(--text-muted)]">{filtered.length} {filtered.length === 1 ? "product" : "products"}</p>
          <div className="flex items-center gap-2">
            <SlidersHorizontal size={16} className="text-[var(--text-muted)]" />
            <select value={sort} onChange={(e) => setSort(e.target.value)} className="input-brand text-sm py-1.5">
              <option value="featured">Featured</option>
              <option value="price-low">Price: Low to High</option>
              <option value="price-high">Price: High to Low</option>
              <option value="rating">Top Rated</option>
            </select>
          </div>
        </div>
        {filtered.length === 0 ? (
          <div className="text-center py-20">
            <p className="text-[var(--text-secondary)] mb-4">No products found</p>
            <Link href="/shop" className="btn-primary">View All Products</Link>
          </div>
        ) : (
          <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-3 xl:grid-cols-4 gap-6 lg:gap-8">
            {filtered.map((product) => <ProductCard key={product.id} product={product} />)}
          </div>
        )}
      </div>
    </>
  );
}

export default function ShopPage() {
  return (
    <Suspense fallback={<div className="max-w-7xl mx-auto px-4 py-20 text-center text-[var(--text-muted)]">Loading...</div>}>
      <ShopContent />
    </Suspense>
  );
}