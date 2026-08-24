"use client";
import Link from "next/link";
import { useState } from "react";
import { AnimatePresence, motion } from "framer-motion";
import { ShoppingBag, Menu, X, Search, User } from "lucide-react";
import { useCartStore } from "@/lib/store/cart";
import { navLinks, siteConfig } from "@/config/site";

export function Header() {
  const [mobileOpen, setMobileOpen] = useState(false);
  const [searchOpen, setSearchOpen] = useState(false);
  const [searchQuery, setSearchQuery] = useState("");
  const itemCount = useCartStore((s) => s.itemCount);
  const openCart = useCartStore((s) => s.openCart);

  return (
    <>
      <div className="bg-[var(--navy)] text-white text-center text-xs py-2 px-4">
        Free shipping on orders over ${siteConfig.shipping.freeThreshold} — Subscribe &amp; save 15%
      </div>
      <header className="sticky top-0 z-50 glass-panel border-b border-[var(--border)]">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          <div className="flex items-center justify-between h-16">
            <div className="flex items-center gap-8">
              <Link href="/" className="flex items-center gap-2">
                <span className="font-[var(--font-display)] text-2xl font-bold tracking-tight text-[var(--navy)]">Tonic</span>
                <span className="copper-bar hidden sm:block" />
              </Link>
              <nav className="hidden lg:flex items-center gap-6">
                {navLinks.map((link) => (
                  <Link key={link.href} href={link.href} className="text-sm font-medium text-[var(--text-secondary)] hover:text-[var(--accent)] transition-colors link-underline">
                    {link.label}
                  </Link>
                ))}
              </nav>
            </div>
            <div className="flex items-center gap-3">
              <button onClick={() => setSearchOpen(!searchOpen)} className="p-2 text-[var(--text-secondary)] hover:text-[var(--accent)] transition-colors" aria-label="Search">
                <Search size={20} />
              </button>
              <Link href="/account" className="hidden sm:block p-2 text-[var(--text-secondary)] hover:text-[var(--accent)] transition-colors" aria-label="Account">
                <User size={20} />
              </Link>
              <button onClick={openCart} className="relative p-2 text-[var(--text-secondary)] hover:text-[var(--accent)] transition-colors" aria-label={`Open cart (${itemCount} items)`}>
                <ShoppingBag size={20} />
                {itemCount > 0 && (
                  <span className="absolute -top-0.5 -right-0.5 bg-[var(--accent)] text-white text-[10px] font-bold rounded-full w-4 h-4 flex items-center justify-center">{itemCount}</span>
                )}
              </button>
              <button onClick={() => setMobileOpen(true)} className="lg:hidden p-2 text-[var(--text)]" aria-label="Open menu">
                <Menu size={22} />
              </button>
            </div>
          </div>
        </div>
        <AnimatePresence>
          {searchOpen && (
            <motion.div initial={{ height: 0, opacity: 0 }} animate={{ height: "auto", opacity: 1 }} exit={{ height: 0, opacity: 0 }} className="border-t border-[var(--border)] overflow-hidden">
              <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 py-4">
                <form onSubmit={(e) => { e.preventDefault(); if (searchQuery.trim()) window.location.href = `/search?q=${encodeURIComponent(searchQuery)}`; }} className="flex gap-2">
                  <input autoFocus type="text" value={searchQuery} onChange={(e) => setSearchQuery(e.target.value)} placeholder="Search electrolytes, adaptogens, collagen..." className="input-brand flex-1" />
                  <button type="submit" className="btn-primary">Search</button>
                </form>
              </div>
            </motion.div>
          )}
        </AnimatePresence>
      </header>
      <AnimatePresence>
        {mobileOpen && (
          <motion.div initial={{ opacity: 0 }} animate={{ opacity: 1 }} exit={{ opacity: 0 }} className="fixed inset-0 z-[60] bg-black/50 backdrop-blur-sm lg:hidden" onClick={() => setMobileOpen(false)}>
            <motion.div initial={{ x: "100%" }} animate={{ x: 0 }} exit={{ x: "100%" }} transition={{ type: "spring", damping: 25, stiffness: 300 }} className="absolute right-0 top-0 bottom-0 w-72 bg-[var(--bg)] p-6" onClick={(e) => e.stopPropagation()}>
              <div className="flex items-center justify-between mb-8">
                <span className="font-[var(--font-display)] text-xl font-bold text-[var(--navy)]">Tonic</span>
                <button onClick={() => setMobileOpen(false)} aria-label="Close menu"><X size={22} /></button>
              </div>
              <nav className="flex flex-col gap-4">
                {navLinks.map((link) => (
                  <Link key={link.href} href={link.href} onClick={() => setMobileOpen(false)} className="text-base font-medium text-[var(--text)] hover:text-[var(--accent)] transition-colors">{link.label}</Link>
                ))}
                <Link href="/account" onClick={() => setMobileOpen(false)} className="text-base font-medium text-[var(--text)] hover:text-[var(--accent)] transition-colors">Account</Link>
              </nav>
            </motion.div>
          </motion.div>
        )}
      </AnimatePresence>
    </>
  );
}