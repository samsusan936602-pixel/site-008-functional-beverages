import { siteConfig } from "@/config/site";

export const metadata = { title: "Cookie Policy — Tonic", description: "Cookie Policy for Tonic functional beverages" };

export default function CookiePolicyPage() {
  return (
    <div className="max-w-3xl mx-auto px-4 sm:px-6 lg:px-8 py-16">
      <div className="copper-bar mb-4" />
      <h1 className="font-[var(--font-display)] text-4xl font-bold text-[var(--navy)] mb-2">Cookie Policy</h1>
      <p className="text-sm text-[var(--text-muted)] mb-8">Last updated: July 30, 2026</p>
      <div className="prose-legal">
        <h2>1. What Are Cookies</h2>
        <p>Cookies are small text files stored on your device when you visit a website. They allow the site to remember your actions and preferences over time.</p>
        <h2>2. Necessary Cookies We Use</h2>
        <p>We use only necessary cookies: cart session (stores cart contents), authentication (keeps you logged in), and security (CSRF protection). These cookies are required for the site to function and cannot be disabled.</p>
        <h2>3. No Analytics or Tracking Cookies</h2>
        <p>We do not currently use analytics cookies (Google Analytics, Facebook Pixel) or tracking cookies for advertising. If we add these in the future, we will update this policy and provide opt-out options.</p>
        <h2>4. Third-Party Cookies</h2>
        <p>Our payment processor (when launched) may set cookies during checkout. These are governed by the processor's privacy policy. We do not control third-party cookies.</p>
        <h2>5. Managing Cookies</h2>
        <p>You can control cookies through your browser settings. Most browsers allow you to: block all cookies, block third-party cookies, clear existing cookies, and set preferences for individual sites. Disabling necessary cookies will affect cart and account functionality.</p>
        <h2>6. Cookie Banner</h2>
        <p>Our cookie banner informs you that we use necessary cookies only. No accept/decline choice is offered because no optional cookies are active.</p>
        <h2>7. CCPA and Cookies</h2>
        <p>California residents have the right to know what cookies are set and to opt out of cookie-based data sharing. Since we do not sell data or use tracking cookies, no opt-out is needed. See our <a href="/privacy#ccpa" className="link-underline text-[var(--accent)]">Privacy Policy</a> for CCPA details.</p>
        <h2>8. Updates</h2>
        <p>We may update this policy if we add new cookies. Material changes will be posted on this page.</p>
        <p className="text-sm text-[var(--text-muted)] mt-8">See also: <a href="/privacy" className="link-underline text-[var(--accent)]">Privacy Policy</a> | <a href="/terms" className="link-underline text-[var(--accent)]">Terms of Service</a></p>
        <p className="text-sm text-[var(--text-muted)]">{siteConfig.legal.companyName} | {siteConfig.address.street}, {siteConfig.address.city}, {siteConfig.address.state} {siteConfig.address.zip}</p>
      </div>
    </div>
  );
}