"use client";
import Link from "next/link";
import { motion } from "framer-motion";
import { Plus } from "lucide-react";
import { Product } from "@/lib/api/types";
import { useCartStore } from "@/lib/store/cart";
import { useToast } from "@/components/ui/Toast";
import { formatUSD } from "@/lib/format";

export function ProductCard({ product }: { product: Product }) {
  const addItem = useCartStore((s) => s.addItem);
  const openCart = useCartStore((s) => s.openCart);
  const { showToast } = useToast();

  const availableVariant = product.variants.find((v) => v.available);
  const isOutOfStock = !availableVariant;

  const handleQuickAdd = (e: React.MouseEvent) => {
    e.preventDefault();
    e.stopPropagation();
    if (!availableVariant) return;
    addItem({
      id: `${product.id}-${availableVariant.id}`,
      productId: product.id,
      title: product.title,
      price: availableVariant.price,
      image: product.images[0] || "",
      variantTitle: availableVariant.title,
    });
    showToast(`${product.title} added to cart`);
    openCart();
  };

  return (
    <motion.div className="h-full min-w-0" whileHover={{ y: -4 }} transition={{ duration: 0.3, ease: [0.32, 0.72, 0, 1] }}>
      <Link href={`/product/${product.id}`} className="card-brand group flex h-full min-w-0 flex-col overflow-hidden">
        <div className="relative aspect-square shrink-0 overflow-hidden bg-white p-5">
          <img src={product.images[0]} alt={product.title} className="h-full w-full object-contain transition-transform duration-700 group-hover:scale-[1.035]" loading="lazy" />
          {product.images[1] && <img src={product.images[1]} alt={product.title} className="absolute inset-0 h-full w-full object-contain p-5 opacity-0 transition-opacity duration-500 group-hover:opacity-100" loading="lazy" />}
          {isOutOfStock && <div className="absolute inset-0 bg-black/50 flex items-center justify-center"><span className="text-white text-sm font-medium bg-[var(--danger)] px-3 py-1 rounded-full">Sold Out</span></div>}
          {!isOutOfStock && (
            <button onClick={handleQuickAdd} className="absolute bottom-3 right-3 w-10 h-10 rounded-full bg-[var(--navy)] text-white flex items-center justify-center opacity-100 sm:opacity-0 sm:group-hover:opacity-100 focus:opacity-100 transition-all duration-300 hover:bg-[var(--accent)] shadow-lg" aria-label={`Quick add ${product.title}`}>
              <Plus size={18} />
            </button>
          )}
        </div>
        <div className="grid min-h-[10.75rem] flex-1 grid-rows-[1.25rem_3rem_1.25rem_1fr] gap-y-1 p-5">
          <p className="line-clamp-1 text-[11px] font-semibold uppercase tracking-[0.12em] text-[var(--accent)]">{product.category}</p>
          <h3 className="line-clamp-2 self-start text-[15px] font-semibold leading-6 text-[var(--text)]">{product.title}</h3>
          <div className="flex items-start">
            {product.reviewCount > 0 && product.reviews.length > 0 ? (
              <p className="text-xs text-[var(--text-muted)]">{product.rating.toFixed(1)} ★ ({product.reviewCount})</p>
            ) : (
              <p className="text-xs font-medium text-[var(--text-muted)]">New arrival</p>
            )}
          </div>
          <div className="mt-auto flex items-end justify-between border-t border-[var(--border)] pt-3">
            <span className="text-xl font-bold tracking-tight text-[var(--navy)]">{formatUSD(product.price)}</span>
            <span className={`text-xs font-semibold ${isOutOfStock ? "text-[var(--danger)]" : "text-[var(--success)]"}`}>
              {isOutOfStock ? "Unavailable" : "In stock"}
            </span>
          </div>
        </div>
      </Link>
    </motion.div>
  );
}

