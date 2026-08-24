import { siteConfig } from "@/config/site";

export const metadata = { title: "Accessibility Statement — Tonic", description: "Accessibility Statement for Tonic" };

export default function AccessibilityPage() {
  return (
    <div className="max-w-3xl mx-auto px-4 sm:px-6 lg:px-8 py-16">
      <div className="copper-bar mb-4" />
      <h1 className="font-[var(--font-display)] text-4xl font-bold text-[var(--navy)] mb-2">Accessibility Statement</h1>
      <p className="text-sm text-[var(--text-muted)] mb-8">Last updated: July 30, 2026</p>
      <div className="prose-legal">
        <h2>1. Our Commitment</h2>
        <p>{siteConfig.legal.companyName} is committed to making our website accessible to everyone, including individuals with disabilities. We aim to comply with the Web Content Accessibility Guidelines (WCAG) 2.1 Level AA and the Americans with Disabilities Act (ADA).</p>
        <h2>2. Measures Taken</h2>
        <p>We have implemented: semantic HTML structure, keyboard navigation support, ARIA labels for interactive elements, sufficient color contrast ratios, alt text for images, and resizable text without loss of functionality.</p>
        <h2>3. Known Limitations</h2>
        <p>Some third-party content (payment widgets, embedded media) may not fully conform to WCAG 2.1 AA. We work with vendors to improve accessibility of third-party components.</p>
        <h2>4. Assistive Technology Compatibility</h2>
        <p>Our site is tested with: screen readers (NVDA, VoiceOver), keyboard-only navigation, and browser zoom up to 200%. We support major browsers including Chrome, Firefox, Safari, and Edge.</p>
        <h2>5. Feedback</h2>
        <p>If you encounter an accessibility barrier, please contact us at {siteConfig.email} or {siteConfig.phone}. We respond to accessibility feedback within 2 business days and work to resolve issues promptly.</p>
        <h2>6. Ongoing Improvements</h2>
        <p>We conduct regular accessibility audits and incorporate feedback from users with disabilities. Accessibility is part of our development process for new features.</p>
        <h2>7. Third-Party Links</h2>
        <p>Our site may link to third-party websites that we do not control. We are not responsible for the accessibility of third-party content.</p>
        <p className="text-sm text-[var(--text-muted)] mt-8">See also: <a href="/privacy" className="link-underline text-[var(--accent)]">Privacy Policy</a> | <a href="/terms" className="link-underline text-[var(--accent)]">Terms of Service</a></p>
        <p className="text-sm text-[var(--text-muted)]">{siteConfig.legal.companyName} | {siteConfig.address.street}, {siteConfig.address.city}, {siteConfig.address.state} {siteConfig.address.zip}</p>
      </div>
    </div>
  );
}