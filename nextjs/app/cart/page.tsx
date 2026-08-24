"use client";
import Link from "next/link";
import { Trash2, Plus, Minus, ShoppingBag } from "lucide-react";
import { useCartStore } from "@/lib/store/cart";
import { formatUSD } from "@/lib/format";

export default function CartPage() {
  const { items, removeItem, updateQuantity, subtotal } = useCartStore();
  if (items.length === 0) {
    return (
      <div className="max-w-7xl mx-auto px-4 py-20 text-center">
        <ShoppingBag size={48} className="text-[var(--text-muted)] mx-auto mb-4" />
        <h1 className="font-[var(--font-display)] text-2xl font-bold text-[var(--navy)] mb-2">Your cart is empty</h1>
        <p className="text-[var(--text-secondary)] mb-8">Browse our functional beverages and find your match.</p>
        <Link href="/shop" className="btn-primary">Start Shopping</Link>
      </div>
    );
  }
  return (
    <div className="max-w-4xl mx-auto px-4 sm:px-6 lg:px-8 py-8">
      <h1 className="font-[var(--font-display)] text-3xl font-bold text-[var(--navy)] mb-8">Shopping Cart</h1>
      <div className="space-y-4 mb-8">
        {items.map((item) => (
          <div key={item.id} className="flex gap-4 border border-[var(--border)] rounded-[var(--radius-lg)] p-4">
            <img src={item.image} alt={item.title} className="w-20 h-20 object-cover rounded-[var(--radius-sm)]" />
            <div className="flex-1">
              <h3 className="text-sm font-medium text-[var(--text)]">{item.title}</h3>
              <p className="text-xs text-[var(--text-muted)] mb-2">{item.variantTitle}</p>
              <div className="flex items-center gap-2">
                <button onClick={() => updateQuantity(item.id, item.quantity - 1)} className="w-7 h-7 rounded border border-[var(--border)] flex items-center justify-center" aria-label="Decrease"><Minus size={12} /></button>
                <span className="text-sm font-medium w-8 text-center">{item.quantity}</span>
                <button onClick={() => updateQuantity(item.id, item.quantity + 1)} className="w-7 h-7 rounded border border-[var(--border)] flex items-center justify-center" aria-label="Increase"><Plus size={12} /></button>
                <button onClick={() => removeItem(item.id)} className="ml-2 text-[var(--text-muted)] hover:text-[var(--danger)]" aria-label="Remove"><Trash2 size={14} /></button>
              </div>
            </div>
            <p className="text-sm font-bold text-[var(--navy)]">{formatUSD(item.price * item.quantity)}</p>
          </div>
        ))}
      </div>
      <div className="border-t border-[var(--border)] pt-6 flex justify-between items-center">
        <div>
          <p className="text-sm text-[var(--text-muted)]">Subtotal</p>
          <p className="text-2xl font-bold text-[var(--navy)]">{formatUSD(subtotal)}</p>
          <p className="text-xs text-[var(--text-muted)] mt-1">Shipping calculated at checkout</p>
        </div>
        <Link href="/checkout" className="btn-primary">Proceed to Checkout</Link>
      </div>
    </div>
  );
}