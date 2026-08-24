"use client";
import { AnimatePresence, motion } from "framer-motion";
import { ShoppingBag, Trash2, Plus, Minus, X } from "lucide-react";
import Link from "next/link";
import { useCartStore } from "@/lib/store/cart";
import { formatUSD } from "@/lib/format";

export function CartDrawer() {
  const { items, isOpen, closeCart, removeItem, updateQuantity, subtotal } = useCartStore();

  return (
    <AnimatePresence>
      {isOpen && (
        <motion.div initial={{ opacity: 0 }} animate={{ opacity: 1 }} exit={{ opacity: 0 }} className="fixed inset-0 z-[80] bg-black/70 backdrop-blur-sm flex items-center justify-center p-4" onClick={closeCart}>
          <motion.div initial={{ scale: 0.9, opacity: 0 }} animate={{ scale: 1, opacity: 1 }} exit={{ scale: 0.9, opacity: 0 }} transition={{ type: "spring", damping: 25, stiffness: 300 }} className="bg-[var(--bg)] rounded-[var(--radius-xl)] w-full max-w-lg max-h-[85vh] flex flex-col overflow-hidden shadow-2xl" onClick={(e) => e.stopPropagation()}>
            <div className="flex items-center justify-between p-5 border-b border-[var(--border)]">
              <h2 className="font-[var(--font-display)] text-xl font-bold text-[var(--navy)]">Your Cart</h2>
              <button onClick={closeCart} aria-label="Close cart" className="p-1 text-[var(--text-muted)] hover:text-[var(--text)]"><X size={20} /></button>
            </div>
            {items.length === 0 ? (
              <div className="flex-1 flex flex-col items-center justify-center p-8 gap-4">
                <ShoppingBag size={48} className="text-[var(--text-muted)]" />
                <p className="text-[var(--text-secondary)]">Your cart is empty</p>
                <Link href="/shop" onClick={closeCart} className="btn-primary">Start Shopping</Link>
              </div>
            ) : (
              <>
                <div className="flex-1 overflow-y-auto p-5 space-y-4">
                  {items.map((item) => (
                    <div key={item.id} className="flex gap-3">
                      <img src={item.image} alt={item.title} className="w-16 h-16 object-cover rounded-[var(--radius-sm)]" />
                      <div className="flex-1">
                        <p className="text-sm font-medium text-[var(--text)] line-clamp-1">{item.title}</p>
                        <p className="text-xs text-[var(--text-muted)]">{item.variantTitle}</p>
                        <div className="flex items-center gap-2 mt-2">
                          <button onClick={() => updateQuantity(item.id, item.quantity - 1)} className="w-6 h-6 rounded border border-[var(--border)] flex items-center justify-center hover:border-[var(--accent)]" aria-label="Decrease quantity"><Minus size={12} /></button>
                          <span className="text-sm font-medium w-6 text-center">{item.quantity}</span>
                          <button onClick={() => updateQuantity(item.id, item.quantity + 1)} className="w-6 h-6 rounded border border-[var(--border)] flex items-center justify-center hover:border-[var(--accent)]" aria-label="Increase quantity"><Plus size={12} /></button>
                          <button onClick={() => removeItem(item.id)} className="ml-2 text-[var(--text-muted)] hover:text-[var(--danger)]" aria-label="Remove item"><Trash2 size={14} /></button>
                        </div>
                      </div>
                      <p className="text-sm font-semibold text-[var(--navy)]">{formatUSD(item.price * item.quantity)}</p>
                    </div>
                  ))}
                </div>
                <div className="p-5 border-t border-[var(--border)] space-y-3">
                  <div className="flex items-center justify-between">
                    <span className="text-sm text-[var(--text-secondary)]">Subtotal</span>
                    <span className="text-lg font-bold text-[var(--navy)]">{formatUSD(subtotal)}</span>
                  </div>
                  <p className="text-xs text-[var(--text-muted)]">Shipping calculated at checkout</p>
                  <Link href="/checkout" onClick={closeCart} className="btn-primary w-full text-center">Checkout</Link>
                  <button onClick={closeCart} className="w-full text-center text-sm text-[var(--text-secondary)] hover:text-[var(--accent)] transition-colors">Continue Shopping</button>
                </div>
              </>
            )}
          </motion.div>
        </motion.div>
      )}
    </AnimatePresence>
  );
}