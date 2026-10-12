"use client";
import { useState } from "react";
import Link from "next/link";

import { Minus, Plus, ShoppingBag, Truck, RotateCcw } from "lucide-react";
import { Product } from "@/lib/api/types";
import { useCartStore } from "@/lib/store/cart";
import { useToast } from "@/components/ui/Toast";
import { formatUSD } from "@/lib/format";
import { siteConfig } from "@/config/site";
import { products } from "@/lib/data/products";
import { ProductCard } from "@/components/product/ProductCard";

export default function ProductDetailClient({ product }: { product: Product }) {
  const [selectedImage, setSelectedImage] = useState(0);
  const [qty, setQty] = useState(1);
  const relatedProducts = products
    .filter((p) => p.categorySlug === product.categorySlug && p.id !== product.id)
    .slice(0, 4);

  const firstAvailableIdx = product.variants.findIndex((v) => v.available);
  const [selectedVariantIdx, setSelectedVariantIdx] = useState(firstAvailableIdx >= 0 ? firstAvailableIdx : 0);
  const selectedVariant = product.variants[selectedVariantIdx];
  const variantAvailable = selectedVariant?.available;
  const addItem = useCartStore((s) => s.addItem);
  const openCart = useCartStore((s) => s.openCart);
  const { showToast } = useToast();

  const handleAddToCart = () => {
    if (!variantAvailable || !selectedVariant) return;
    addItem({
      id: `${product.id}-${selectedVariant.id}`,
      productId: product.id,
      title: product.title,
      price: selectedVariant.price,
      image: product.images[0] || "",
      variantTitle: selectedVariant.title,
    }, qty);
    showToast(`${product.title} added to cart`);
    openCart();
  };

  return (
    <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 py-8">
      <nav className="text-sm text-[var(--text-muted)] mb-6">
        <Link href="/" className="hover:text-[var(--accent)]">Home</Link> / <Link href="/shop" className="hover:text-[var(--accent)]">Shop</Link> / <Link href={`/shop?cat=${product.categorySlug}`} className="hover:text-[var(--accent)]">{product.category}</Link> / <span className="text-[var(--text)]">{product.title}</span>
      </nav>
      <div className="grid grid-cols-1 lg:grid-cols-2 gap-12">
        <div>
          <div className="bezel-outer mb-4">
            <div className="bezel-inner aspect-square overflow-hidden rounded-[var(--radius-lg)]">
              <img src={product.images[selectedImage]} alt={product.title} className="w-full h-full object-cover" />
            </div>
          </div>
          {product.images.length > 1 && (
            <div className="flex gap-3">
              {product.images.slice(0, 5).map((img, i) => (
                <button key={i} onClick={() => setSelectedImage(i)} className={`w-20 h-20 rounded-[var(--radius-sm)] overflow-hidden border-2 transition-colors ${i === selectedImage ? "border-[var(--accent)]" : "border-transparent"}`}>
                  <img src={img} alt={`${product.title} ${i + 1}`} className="w-full h-full object-cover" />
                </button>
              ))}
            </div>
          )}
        </div>
        <div>
          <p className="text-sm text-[var(--accent)] font-medium uppercase tracking-wider mb-2">{product.category}</p>
          <h1 className="font-[var(--font-display)] text-3xl font-bold text-[var(--navy)] mb-3">{product.title}</h1>
          {product.sku && <p className="text-xs text-[var(--text-muted)] uppercase mb-4">Catalog reference: {product.sku}</p>}
          <p className="text-2xl font-bold text-[var(--navy)] mb-6">{formatUSD(selectedVariant?.price ?? product.price)}</p>
          <p className="text-sm text-[var(--text-muted)] mb-4">Catalog information may change. Check the manufacturer’s current label for ingredients, allergens, and serving instructions.</p><p className="text-[var(--text-secondary)] leading-relaxed mb-8">{product.longDescription}</p>

          {product.variants.length > 1 && (
            <div className="mb-6">
              <p className="text-sm font-medium text-[var(--text)] mb-3">Select Option</p>
              <div className="flex flex-wrap gap-2">
                {product.variants.map((v, i) => (
                  <button key={v.id} onClick={() => setSelectedVariantIdx(i)} disabled={!v.available}
                    className={`px-4 py-2 rounded-[var(--radius-sm)] text-sm font-medium border transition-all ${i === selectedVariantIdx ? "border-[var(--accent)] bg-[var(--accent)]/5 text-[var(--accent)]" : "border-[var(--border)] text-[var(--text-secondary)]"} ${!v.available ? "opacity-40 cursor-not-allowed" : "hover:border-[var(--accent)]"}`}>
                    {v.title}{!v.available && " — Sold Out"}
                  </button>
                ))}
              </div>
            </div>
          )}

          <div className="flex items-center gap-4 mb-8">
            <div className="flex items-center border border-[var(--border)] rounded-[var(--radius-sm)]">
              <button onClick={() => setQty(Math.max(1, qty - 1))} className="p-3 hover:bg-[var(--bg-secondary)]" aria-label="Decrease quantity"><Minus size={16} /></button>
              <span className="w-12 text-center font-medium">{qty}</span>
              <button onClick={() => setQty(qty + 1)} className="p-3 hover:bg-[var(--bg-secondary)]" aria-label="Increase quantity"><Plus size={16} /></button>
            </div>
            <button onClick={handleAddToCart} disabled={!variantAvailable} className="btn-primary flex-1 flex items-center justify-center gap-2 disabled:opacity-50">
              {variantAvailable ? <><ShoppingBag size={18} /> Add to Cart</> : "Sold Out"}
            </button>
          </div>

          {product.materials.length > 0 && (
            <div className="mb-6">
              <h3 className="text-sm font-semibold text-[var(--text)] mb-2">Key Ingredients</h3>
              <div className="flex flex-wrap gap-2">
                {product.materials.map((m, i) => <span key={i} className="text-xs bg-[var(--bg-secondary)] px-3 py-1 rounded-full text-[var(--text-secondary)]">{m}</span>)}
              </div>
            </div>
          )}

          {Object.keys(product.specs).length > 0 && (
            <div className="mb-6">
              <h3 className="text-sm font-semibold text-[var(--text)] mb-2">Specifications</h3>
              <dl className="grid grid-cols-2 gap-2">
                {Object.entries(product.specs).map(([k, v]) => (
                  <div key={k} className="flex justify-between text-sm border-b border-[var(--border-light)] pb-1">
                    <dt className="text-[var(--text-muted)]">{k}</dt><dd className="text-[var(--text)] font-medium">{v}</dd>
                  </div>
                ))}
              </dl>
            </div>
          )}

          <div className="border-t border-[var(--border)] pt-6 space-y-3">
            <div className="flex items-center gap-3 text-sm text-[var(--text-secondary)]"><Truck size={16} className="text-[var(--accent)]" /> {product.shippingInfo}</div>
            <div className="flex items-center gap-3 text-sm text-[var(--text-secondary)]"><RotateCcw size={16} className="text-[var(--accent)]" /> See our Returns Policy for purchase-related questions.</div>
          </div>
        </div>
      </div>

      {/* Related Products */}
      {relatedProducts.length > 0 && (
        <div className="mt-16">
          <h2 className="font-[var(--font-display)] text-2xl font-bold text-[var(--navy)] mb-6">You might also like</h2>
          <div className="grid grid-cols-2 lg:grid-cols-4 gap-6">
            {relatedProducts.map((p) => <ProductCard key={p.id} product={p} />)}
          </div>
        </div>
      )}
    </div>
  );
}
