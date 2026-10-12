import { siteConfig } from "@/config/site";

export const metadata = { title: "Accessibility Statement — Vaylen Commerce", description: "Accessibility Statement for Vaylen Commerce" };

export default function AccessibilityPage() {
  return (
    <div className="max-w-3xl mx-auto px-4 sm:px-6 lg:px-8 py-16">
      <div className="copper-bar mb-4" />
      <h1 className="font-[var(--font-display)] text-4xl font-bold text-[var(--navy)] mb-2">Accessibility Statement</h1>
      <p className="text-sm text-[var(--text-muted)] mb-8">Last updated: September 14, 2026</p>
      <div className="prose-legal">
<h2>Our aim</h2><p>{siteConfig.legal.companyName} aims to make this website usable by people with a range of abilities and devices.</p><h2>Current status</h2><p>We have not completed a comprehensive accessibility conformance audit or verified compatibility with every screen reader, browser, and zoom setting. We welcome reports of barriers.</p><h2>Report an issue</h2><p>Email <a href={`mailto:${siteConfig.email}`}>{siteConfig.email}</a> with the page address, what you were trying to do, and the issue you encountered. If useful, include your browser and assistive technology.</p><h2>External content</h2><p>Third-party websites and product content may have their own accessibility limitations.</p>
      </div>
    </div>
  );
}