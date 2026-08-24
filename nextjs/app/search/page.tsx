"use client";
import { Suspense, useState, useEffect } from "react";
import { useSearchParams } from "next/navigation";
import Link from "next/link";
import { Search } from "lucide-react";
import { products } from "@/lib/data/products";
import { categories } from "@/config/site";
import { ProductCard } from "@/components/product/ProductCard";

function SearchContent() {
  const params = useSearchParams();
  const q = params.get("q") || "";
  const cat = params.get("category") || "all";
  const [activeCat, setActiveCat] = useState(cat);
  const [query, setQuery] = useState(q);

  useEffect(() => { setQuery(q); setActiveCat(cat); }, [q, cat]);

  const filtered = products.filter((p) => {
    const matchesQ = !query || p.title.toLowerCase().includes(query.toLowerCase()) || p.description.toLowerCase().includes(query.toLowerCase()) || p.tags.some((t) => t.toLowerCase().includes(query.toLowerCase()));
    const matchesCat = activeCat === "all" || p.categorySlug === activeCat;
    return matchesQ && matchesCat;
  });

  return (
    <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 py-8">
      <div className="copper-bar mb-4" />
      <h1 className="font-[var(--font-display)] text-3xl font-bold text-[var(--navy)] mb-6">Search</h1>
      <form onSubmit={(e) => e.preventDefault()} className="flex gap-2 mb-6">
        <div className="relative flex-1">
          <Search className="absolute left-3 top-1/2 -translate-y-1/2 text-[var(--text-muted)]" size={18} />
          <input type="text" value={query} onChange={(e) => setQuery(e.target.value)} placeholder="Search products..." className="input-brand w-full pl-10" />
        </div>
      </form>
      <div className="flex flex-wrap gap-2 mb-6">
        <button onClick={() => setActiveCat("all")} className={`px-4 py-2 rounded-full text-sm font-medium ${activeCat === "all" ? "bg-[var(--navy)] text-white" : "bg-[var(--surface)] border border-[var(--border)] text-[var(--text-secondary)]"}`}>All</button>
        {categories.map((c) => (
          <button key={c.id} onClick={() => setActiveCat(c.slug)} className={`px-4 py-2 rounded-full text-sm font-medium ${activeCat === c.slug ? "bg-[var(--navy)] text-white" : "bg-[var(--surface)] border border-[var(--border)] text-[var(--text-secondary)]"}`}>{c.name}</button>
        ))}
      </div>
      <p className="text-sm text-[var(--text-muted)] mb-4">{filtered.length} {filtered.length === 1 ? "result" : "results"}</p>
      {filtered.length === 0 ? (
        <div className="text-center py-20">
          <p className="text-[var(--text-secondary)] mb-4">No products found matching "{query}"</p>
          <Link href="/shop" className="btn-primary">Browse All Products</Link>
        </div>
      ) : (
        <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-3 xl:grid-cols-4 gap-6">
          {filtered.map((p) => <ProductCard key={p.id} product={p} />)}
        </div>
      )}
    </div>
  );
}

export default function SearchPage() {
  return (
    <Suspense fallback={<div className="max-w-7xl mx-auto px-4 py-20 text-center text-[var(--text-muted)]">Loading...</div>}>
      <SearchContent />
    </Suspense>
  );
}