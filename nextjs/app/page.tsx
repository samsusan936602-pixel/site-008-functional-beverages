"use client";

import { useState } from "react";
import Link from "next/link";
import { ArrowRight, Check } from "lucide-react";
import { motion } from "framer-motion";
import { RevealOnScroll } from "@/components/animations/RevealOnScroll";
import { categories, siteConfig } from "@/config/site";
import { products } from "@/lib/data/products";
import type { Product } from "@/lib/api/types";
import { formatUSD } from "@/lib/format";

const CURATED_TITLES: Record<string, string> = {
  "electrolyte-hydration": "Bombshells",
  "adaptogen-lattes": "Nourish Chocolate & Vanilla",
  "collagen-beauty": "Strawberry Lemonade Collagen Peptides",
  "mushroom-wellness": "Coffee Starter Kit",
  "energy-performance": "Elevate",
  "gut-health": "Synbiotic+",
};

function NewsletterForm() {
  const [email, setEmail] = useState("");
  const [subscribed, setSubscribed] = useState(false);

  if (subscribed) {
    return (
      <div className="flex items-center gap-2 text-sm font-semibold text-[#102A88]">
        <Check size={18} aria-hidden="true" />
        You are on the list. Check your inbox for 15% off.
      </div>
    );
  }

  return (
    <form
      className="flex w-full max-w-lg flex-col gap-3 sm:flex-row"
      onSubmit={(event) => {
        event.preventDefault();
        if (email) setSubscribed(true);
      }}
    >
      <label className="sr-only" htmlFor="newsletter-email">Email address</label>
      <input
        id="newsletter-email"
        type="email"
        required
        value={email}
        onChange={(event) => setEmail(event.target.value)}
        placeholder="Email address"
        className="min-w-0 flex-1 border-2 border-[#102A88] bg-transparent px-5 py-3 text-sm text-[#101114] outline-none placeholder:text-[#102A88]/60 focus:bg-white"
      />
      <button type="submit" className="inline-flex items-center justify-center gap-2 bg-[#102A88] px-6 py-3 text-sm font-semibold text-white transition hover:bg-[#071C66]">
        Join the list <ArrowRight size={16} aria-hidden="true" />
      </button>
    </form>
  );
}

function EditorialProductTile({ product, large = false }: { product: Product; large?: boolean }) {
  const available = product.variants.find((variant) => variant.available);

  return (
    <Link href={`/product/${product.id}`} className="group flex h-full min-w-0 flex-col overflow-hidden border-2 border-[#102A88] bg-white">
      <div className={`relative overflow-hidden bg-[#F4F1FF] p-6 ${large ? "min-h-[22rem] flex-1 sm:p-10" : "aspect-[16/9] sm:p-7"}`}>
        <img
          src={product.images[0]}
          alt={product.title}
          className="h-full w-full object-contain transition duration-500 group-hover:scale-[1.035]"
          loading="lazy"
        />
      </div>
      <div className={`grid border-t-2 border-[#102A88] ${large ? "gap-4 p-6 sm:grid-cols-[1fr_auto] sm:items-end sm:p-8" : "gap-3 p-5"}`}>
        <div className="min-w-0">
          <p className="line-clamp-1 text-[11px] font-bold uppercase tracking-[0.13em] text-[#2449D8]">{product.category}</p>
          <h3 className={`${large ? "mt-2 text-2xl sm:text-3xl" : "mt-1 text-lg"} line-clamp-2 font-[var(--font-display)] font-bold leading-tight text-[#101114]`}>{product.title}</h3>
        </div>
        <div className={`flex items-end justify-between gap-5 ${large ? "sm:flex-col sm:items-end" : ""}`}>
          <span className="text-xl font-bold text-[#102A88]">{formatUSD(product.price)}</span>
          <span className={`text-xs font-semibold ${available ? "text-[var(--success)]" : "text-[var(--danger)]"}`}>{available ? "In stock" : "Sold out"}</span>
        </div>
      </div>
    </Link>
  );
}

export default function Home() {
  const curatedProducts = categories
    .map((category) => products.find((product) => product.title === CURATED_TITLES[category.slug]) ?? products.find((product) => product.categorySlug === category.slug))
    .filter((product): product is Product => Boolean(product));
  const [activeCategory, setActiveCategory] = useState(categories[0].slug);
  const activeCategoryData = categories.find((category) => category.slug === activeCategory) ?? categories[0];
  const activeProduct = curatedProducts.find((product) => product.categorySlug === activeCategory) ?? curatedProducts[0];
  const heroProducts = [curatedProducts[0], curatedProducts[2], curatedProducts[3]].filter((product): product is Product => Boolean(product));
  const editProducts = [curatedProducts[1], curatedProducts[4], curatedProducts[5]].filter((product): product is Product => Boolean(product));
  const detailProduct = curatedProducts[2] ?? curatedProducts[0];

  return (
    <>
      <section className="overflow-hidden border-b-2 border-[#102A88] bg-[#2449D8] text-white">
        <div className="mx-auto grid max-w-7xl lg:h-[min(680px,calc(100dvh-72px))] lg:min-h-[600px] lg:grid-cols-[.9fr_1.1fr]">
          <div className="flex flex-col justify-between px-4 py-12 sm:px-6 lg:px-8 lg:py-14">
            <motion.div initial={{ opacity: 0, y: 24 }} animate={{ opacity: 1, y: 0 }} transition={{ duration: 0.7, ease: [0.16, 1, 0.3, 1] }}>
              <h1 className="max-w-2xl font-[var(--font-display)] text-6xl font-bold leading-[0.88] tracking-[-0.065em] sm:text-7xl xl:text-[6rem]">
                Function first.<br />Flavor follows.
              </h1>
              <p className="mt-7 max-w-md text-base leading-7 text-white/75 sm:text-lg">
                Hydration, energy, beauty, gut health, and daily rituals. Every label clear before it reaches your cart.
              </p>
              <div className="mt-9 flex flex-wrap gap-3">
                <Link href="/shop" className="inline-flex items-center gap-2 bg-[var(--accent-bright)] px-6 py-3.5 text-sm font-bold text-[#102A88] transition hover:bg-white">
                  Explore the edit <ArrowRight size={17} aria-hidden="true" />
                </Link>
                <Link href="/serving-guide" className="inline-flex items-center border-2 border-white/60 px-6 py-3 text-sm font-semibold text-white transition hover:border-white hover:bg-white hover:text-[#102A88]">
                  Serving guide
                </Link>
              </div>
            </motion.div>
            <div className="mt-12 grid grid-cols-3 border-t border-white/25 pt-5 text-xs text-white/65 sm:text-sm">
              <div className="pr-4"><strong className="block text-white">180 products</strong>Six functions</div>
              <div className="border-x border-white/25 px-4"><strong className="block text-white">US only</strong>Domestic shipping</div>
              <div className="pl-4"><strong className="block text-white">Guest ready</strong>No login needed</div>
            </div>
          </div>

          <div className="relative min-h-[34rem] bg-[var(--accent-bright)] p-4 sm:p-7 lg:min-h-0 lg:p-8">
            <div className="grid h-full grid-cols-[1.08fr_.92fr] grid-rows-2 gap-3 sm:gap-5">
              {heroProducts.map((product, index) => (
                <motion.div
                  key={product.id}
                  initial={{ opacity: 0, y: 28 }}
                  animate={{ opacity: 1, y: 0 }}
                  transition={{ duration: 0.7, delay: 0.08 + index * 0.12, ease: [0.16, 1, 0.3, 1] }}
                  className={`group relative overflow-hidden border-2 border-[#102A88] bg-white ${index === 0 ? "row-span-2" : ""}`}
                >
                  <Link href={`/product/${product.id}`} className="block h-full p-5 pb-14 sm:p-7 sm:pb-16">
                    <img src={product.images[0]} alt={product.title} className="h-full w-full object-contain transition duration-500 group-hover:scale-[1.035]" />
                  </Link>
                  <div className="absolute inset-x-0 bottom-0 flex items-center justify-between border-t-2 border-[#102A88] bg-[#F4F1FF] px-4 py-3 text-[#101114]">
                    <span className="line-clamp-1 text-xs font-bold sm:text-sm">{product.title}</span>
                    <ArrowRight size={16} className="ml-3 shrink-0 text-[#2449D8]" aria-hidden="true" />
                  </div>
                </motion.div>
              ))}
            </div>
          </div>
        </div>

        <nav aria-label="Shop by function" className="border-t-2 border-[#102A88] bg-white text-[#102A88]">
          <div className="mx-auto grid max-w-7xl grid-cols-2 px-4 sm:px-6 md:grid-cols-3 lg:px-8 xl:grid-cols-6">
            {categories.map((category, index) => (
              <Link key={category.id} href={`/shop?cat=${category.slug}`} className="flex min-w-0 items-center gap-3 border-b border-r border-[#102A88]/20 px-3 py-4 text-sm font-bold transition hover:bg-[#F1FF68] xl:border-b-0">
                <span className="text-[10px] text-[#2449D8]">0{index + 1}</span>{category.name}
              </Link>
            ))}
          </div>
        </nav>
      </section>

      <section className="bg-white py-20 sm:py-28">
        <div className="mx-auto max-w-7xl px-4 sm:px-6 lg:px-8">
          <RevealOnScroll>
            <div className="max-w-3xl">
              <h2 className="font-[var(--font-display)] text-5xl font-bold leading-[0.92] tracking-[-0.055em] text-[#101114] sm:text-6xl">Start with what you need.</h2>
              <p className="mt-5 max-w-xl text-base leading-7 text-[var(--text-secondary)]">Move through six functions and preview one considered starting point before entering the full collection.</p>
            </div>
          </RevealOnScroll>

          <div className="mt-12 grid border-2 border-[#102A88] lg:grid-cols-[.92fr_1.08fr]">
            <div className="divide-y divide-[#102A88]">
              {categories.map((category, index) => {
                const isActive = category.slug === activeCategory;
                return (
                  <button
                    key={category.id}
                    type="button"
                    onClick={() => setActiveCategory(category.slug)}
                    onMouseEnter={() => setActiveCategory(category.slug)}
                    onFocus={() => setActiveCategory(category.slug)}
                    aria-pressed={isActive}
                    className={`grid w-full grid-cols-[3rem_1fr_auto] items-center gap-4 px-5 py-5 text-left transition sm:px-7 ${isActive ? "bg-[#2449D8] text-white" : "bg-white text-[#101114] hover:bg-[#F4F1FF]"}`}
                  >
                    <span className={`text-xs font-bold ${isActive ? "text-[var(--accent-bright)]" : "text-[#2449D8]"}`}>0{index + 1}</span>
                    <span className="font-[var(--font-display)] text-xl font-bold sm:text-2xl">{category.name}</span>
                    <ArrowRight size={19} aria-hidden="true" />
                  </button>
                );
              })}
            </div>

            {activeProduct && (
              <div className="grid min-h-[31rem] bg-[var(--accent-bright)] sm:grid-cols-[1fr_.72fr] lg:grid-cols-1 xl:grid-cols-[1fr_.72fr]">
                <div className="flex items-center justify-center p-8 sm:p-10">
                  <motion.img
                    key={activeProduct.id}
                    initial={{ opacity: 0, scale: 0.96 }}
                    animate={{ opacity: 1, scale: 1 }}
                    transition={{ duration: 0.35 }}
                    src={activeProduct.images[0]}
                    alt={activeProduct.title}
                    className="h-full max-h-[24rem] w-full object-contain"
                  />
                </div>
                <div className="flex flex-col justify-end border-t-2 border-[#102A88] bg-[#F4F1FF] p-6 sm:border-l-2 sm:border-t-0 lg:border-l-0 lg:border-t-2 xl:border-l-2 xl:border-t-0">
                  <p className="text-[11px] font-bold uppercase tracking-[0.13em] text-[#2449D8]">{activeCategoryData.name}</p>
                  <h3 className="mt-2 font-[var(--font-display)] text-2xl font-bold leading-tight text-[#101114]">{activeProduct.title}</h3>
                  <p className="mt-3 line-clamp-3 text-sm leading-6 text-[var(--text-secondary)]">{activeCategoryData.description}</p>
                  <Link href={`/product/${activeProduct.id}`} className="mt-6 inline-flex items-center gap-2 text-sm font-bold text-[#102A88]">View product <ArrowRight size={16} aria-hidden="true" /></Link>
                </div>
              </div>
            )}
          </div>
        </div>
      </section>

      <section className="bg-[#F4F1FF] py-20 sm:py-28">
        <div className="mx-auto max-w-7xl px-4 sm:px-6 lg:px-8">
          <RevealOnScroll>
            <div className="flex flex-wrap items-end justify-between gap-6 border-b-2 border-[#102A88] pb-7">
              <h2 className="font-[var(--font-display)] text-5xl font-bold leading-[0.92] tracking-[-0.055em] text-[#101114] sm:text-6xl">The daily edit.</h2>
              <Link href="/shop" className="inline-flex items-center gap-2 text-sm font-bold text-[#102A88]">View all 180 products <ArrowRight size={16} aria-hidden="true" /></Link>
            </div>
          </RevealOnScroll>

          <div className="mt-8 grid gap-5 lg:grid-cols-[1.25fr_.75fr]">
            {editProducts[0] && (
              <RevealOnScroll className="h-full"><EditorialProductTile product={editProducts[0]} large /></RevealOnScroll>
            )}
            <div className="grid gap-5 sm:grid-cols-2 lg:grid-cols-1">
              {editProducts.slice(1).map((product, index) => (
                <RevealOnScroll key={product.id} delay={(index + 1) * 0.08} className="h-full"><EditorialProductTile product={product} /></RevealOnScroll>
              ))}
            </div>
          </div>
        </div>
      </section>

      {detailProduct && (
        <section className="bg-[#102A88] py-20 text-white sm:py-28">
          <div className="mx-auto grid max-w-7xl gap-12 px-4 sm:px-6 lg:grid-cols-[.8fr_1.2fr] lg:items-start lg:px-8">
            <RevealOnScroll>
              <h2 className="font-[var(--font-display)] text-5xl font-bold leading-[0.92] tracking-[-0.055em] sm:text-6xl">The label, opened up.</h2>
              <p className="mt-6 max-w-md text-base leading-7 text-white/70">Variant availability, materials, specifications, and SKU details live on every product page.</p>
              <Link href={`/product/${detailProduct.id}`} className="mt-8 inline-flex items-center gap-2 bg-[var(--accent-bright)] px-5 py-3 text-sm font-bold text-[#102A88]">See a product page <ArrowRight size={16} aria-hidden="true" /></Link>
            </RevealOnScroll>
            <RevealOnScroll delay={0.12}>
              <dl className="border-t-2 border-white/45">
                <div className="grid gap-3 border-b border-white/25 py-6 sm:grid-cols-[10rem_1fr]"><dt className="text-sm text-white/55">Materials</dt><dd className="font-[var(--font-display)] text-2xl font-bold">{detailProduct.materials.slice(0, 3).join(", ")}</dd></div>
                <div className="grid gap-3 border-b border-white/25 py-6 sm:grid-cols-[10rem_1fr]"><dt className="text-sm text-white/55">Variants</dt><dd className="font-[var(--font-display)] text-2xl font-bold">Available options shown before adding to cart</dd></div>
                <div className="grid gap-3 border-b border-white/25 py-6 sm:grid-cols-[10rem_1fr]"><dt className="text-sm text-white/55">Returns</dt><dd className="font-[var(--font-display)] text-2xl font-bold">{siteConfig.returnsWindowDays}-day window for eligible orders</dd></div>
              </dl>
            </RevealOnScroll>
          </div>
        </section>
      )}

      <section className="border-y-2 border-[#102A88] bg-[var(--accent-bright)] py-16 sm:py-20">
        <div className="mx-auto grid max-w-7xl gap-8 px-4 sm:px-6 lg:grid-cols-[1fr_auto] lg:items-end lg:px-8">
          <div>
            <h2 className="max-w-2xl font-[var(--font-display)] text-4xl font-bold leading-none tracking-[-0.045em] text-[#102A88] sm:text-5xl">Useful notes for the daily mix.</h2>
            <p className="mt-4 max-w-lg text-sm leading-6 text-[#102A88]/75">New arrivals and functional beverage reading, sent with a first-order offer.</p>
          </div>
          <NewsletterForm />
        </div>
      </section>
    </>
  );
}
