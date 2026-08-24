"use client";
import Link from "next/link";
import { Beaker, Leaf, TrendingUp, ArrowRight } from "lucide-react";
import { RevealOnScroll } from "@/components/animations/RevealOnScroll";
import { products } from "@/lib/data/products";

export default function AboutPage() {
  const heroImg = products[5]?.images?.[0] || "";
  return (
    <div className="max-w-4xl mx-auto px-4 sm:px-6 lg:px-8 py-16">
      <RevealOnScroll>
        <div className="copper-bar mb-4" />
        <h1 className="font-[var(--font-display)] text-4xl font-bold text-[var(--navy)] mb-6">About Tonic</h1>
      </RevealOnScroll>
      {heroImg && (
        <div className="bezel-outer mb-12">
          <div className="bezel-inner aspect-[16/9] overflow-hidden rounded-[var(--radius-lg)]">
            <img src={heroImg} alt="Tonic products" className="w-full h-full object-cover" />
          </div>
        </div>
      )}
      <RevealOnScroll delay={0.1}>
        <div className="prose-legal">
          <h2>Why we started</h2>
          <p>The functional beverage market is full of products making vague wellness claims — "adaptogenic," "gut-friendly," "energy-boosting" — without backing them up with ingredient amounts or research. We built Tonic to be the alternative.</p>
          <p>We source only products that publish their active ingredient amounts in milligrams, use clinically-studied compounds at effective doses, and undergo third-party testing. No proprietary blends. No filler excipients. No marketing fluff.</p>
          <h2>What we look for</h2>
          <p>Every product on Tonic meets three criteria:</p>
          <ul className="list-disc pl-6 mb-4">
            <li><strong>Transparent dosing:</strong> Active ingredients listed with exact milligram amounts, not hidden behind "proprietary blend" labels.</li>
            <li><strong>Clean formulation:</strong> No artificial colors, sweeteners, or filler excipients. Sweeteners limited to stevia, monk fruit, or nothing.</li>
            <li><strong>Third-party tested:</strong> Every batch verified by an independent lab for purity and label accuracy.</li>
          </ul>
          <h2>Our categories</h2>
          <p>We organize products by their primary functional benefit — hydration, adaptogenic stress support, collagen for skin and joints, mushroom-based cognitive support, clean energy, and gut health. Each category page explains the active compounds and what the research says.</p>
          <h2>What we don't do</h2>
          <p>We don't make medical claims. We don't promise cures. We don't use influencer testimonials without disclosure. And we don't sell anything we wouldn't drink ourselves.</p>
          <div className="grid grid-cols-1 md:grid-cols-3 gap-6 mt-12">
            <div className="text-center">
              <Beaker className="text-[var(--accent)] mx-auto mb-3" size={32} />
              <h3 className="font-[var(--font-display)] text-lg font-bold text-[var(--navy)] mb-1">Science-first</h3>
              <p className="text-sm text-[var(--text-secondary)]">Ingredients backed by peer-reviewed research</p>
            </div>
            <div className="text-center">
              <Leaf className="text-[var(--accent)] mx-auto mb-3" size={32} />
              <h3 className="font-[var(--font-display)] text-lg font-bold text-[var(--navy)] mb-1">Clean labels</h3>
              <p className="text-sm text-[var(--text-secondary)]">No artificial colors, sweeteners, or fillers</p>
            </div>
            <div className="text-center">
              <TrendingUp className="text-[var(--accent)] mx-auto mb-3" size={32} />
              <h3 className="font-[var(--font-display)] text-lg font-bold text-[var(--navy)] mb-1">Transparent</h3>
              <p className="text-sm text-[var(--text-secondary)]">Every active compound listed with mg amounts</p>
            </div>
          </div>
          <div className="text-center mt-12">
            <Link href="/shop" className="btn-primary inline-flex items-center gap-2">Browse Products <ArrowRight size={16} /></Link>
          </div>
        </div>
      </RevealOnScroll>
    </div>
  );
}