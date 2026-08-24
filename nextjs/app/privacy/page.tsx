import { siteConfig } from "@/config/site";

export const metadata = { title: "Privacy Policy — Tonic", description: "Privacy Policy for Tonic functional beverages" };

export default function PrivacyPage() {
  return (
    <div className="max-w-3xl mx-auto px-4 sm:px-6 lg:px-8 py-16">
      <div className="copper-bar mb-4" />
      <h1 className="font-[var(--font-display)] text-4xl font-bold text-[var(--navy)] mb-2">Privacy Policy</h1>
      <p className="text-sm text-[var(--text-muted)] mb-8">Last updated: July 30, 2026</p>
      <div className="prose-legal">
        <h2>1. Information We Collect</h2>
        <p>We collect information you provide directly: name, email, phone, shipping address, and payment information (processed by our payment provider, not stored on our servers). We also collect browsing data: IP address, browser type, pages visited, and cookies.</p>
        <h2>2. How We Use Your Information</h2>
        <p>We use your information to: process and ship orders, send order confirmations and shipping updates, respond to customer service inquiries, send marketing emails (with consent), improve our website and product offerings, and comply with legal obligations.</p>
        <h2>3. California Consumer Privacy Act (CCPA) and CPRA</h2>
        <p id="ccpa">California residents have the right to: know what personal information we collect, request deletion of their personal information, opt out of the sale or sharing of their personal information, and not be discriminated against for exercising these rights. We do not sell personal information. To exercise your rights, email {siteConfig.email} with "CCPA Request" in the subject line.</p>
        <h2>4. Children's Privacy (COPPA)</h2>
        <p>Our website is not directed to children under 13. We do not knowingly collect personal information from children under 13. If you believe a child has provided us with personal information, contact us and we will delete it promptly.</p>
        <h2>5. CAN-SPAM Compliance</h2>
        <p>We comply with the CAN-SPAM Act. Marketing emails include a clear unsubscribe link and our physical mailing address. To unsubscribe, click the link in any marketing email or contact {siteConfig.email}.</p>
        <h2>6. Cookies</h2>
        <p>We use necessary cookies for cart functionality and session management. We do not use tracking or analytics cookies at this time. See our <a href="/cookie-policy" className="link-underline text-[var(--accent)]">Cookie Policy</a> for details.</p>
        <h2>7. Data Breach Notification</h2>
        <p>In the event of a data breach affecting your personal information, we will notify affected users within 72 hours of discovery, in accordance with applicable laws. Notifications will include: the nature of the breach, types of information compromised, steps taken to mitigate, and recommended actions.</p>
        <h2>8. Third-Party Processors</h2>
        <p>We share data with these third-party service providers: Shopify (e-commerce platform), payment processors (PCI-compliant), shipping carriers (fulfillment), and email service providers (order communications). Each processor is bound by data protection agreements.</p>
        <h2>9. Data Retention</h2>
        <p>We retain personal information for: active accounts (indefinitely until deletion requested), order records (7 years for tax compliance), marketing data (until unsubscribe), and support communications (2 years).</p>
        <h2>10. Your Rights</h2>
        <p>You have the right to: access your personal data, request correction, request deletion, opt out of marketing, and file a complaint with the FTC or your state attorney general.</p>
        <h2>11. Security Measures</h2>
        <p>We implement: SSL/TLS encryption for data in transit, encrypted storage for sensitive data, access controls limited to authorized personnel, regular security assessments, and incident response procedures.</p>
        <h2>12. International Users</h2>
        <p>We currently ship only within the United States. If you access our site from outside the US, your information is processed in the US and subject to US law.</p>
        <h2>13. GDPR</h2>
        <p>While we primarily serve US customers, EU/UK users have the right to: access, rectification, erasure, restriction, portability, and objection. Contact {siteConfig.email} for GDPR requests.</p>
        <h2>14. Changes to This Policy</h2>
        <p>We may update this policy. Material changes will be notified by email 30 days before taking effect. Continued use after changes constitutes acceptance.</p>
        <h2>15. Do Not Sell My Personal Information</h2>
        <p>We do not sell your personal information. California residents can exercise their right to opt out by contacting {siteConfig.email}. See our footer "Do Not Sell My Info" link.</p>
        <h2>16. Do Not Track Signals</h2>
        <p>Our website does not respond to "Do Not Track" (DNT) browser signals, as there is no industry consensus on what DNT means. However, since we do not use tracking or advertising cookies, your browsing data is not tracked for advertising purposes. See our <a href="/cookie-policy" className="link-underline text-[var(--accent)]">Cookie Policy</a> for details.</p>
        <h2>17. Sale and Sharing of Personal Information</h2>
        <p>Under CCPA, "sale" is broadly defined to include sharing personal information with third parties for valuable consideration. We do not sell, rent, or share your personal information for cross-context behavioral advertising. We share data only with the third-party processors listed in Section 8, solely for the purpose of fulfilling orders and operating our business.</p>
        <h2>18. Financial Information</h2>
        <p>Payment card information is handled entirely by our PCI-compliant payment processor. We never store, transmit, or process raw card data on our servers. When payment is fully launched, card data flows directly from your browser to the processor via encrypted channels. See our <a href="/terms" className="link-underline text-[var(--accent)]">Terms of Service</a> for payment terms.</p>
        <h2>19. Contact</h2>
        <p>{siteConfig.legal.companyName}<br />{siteConfig.address.street}<br />{siteConfig.address.city}, {siteConfig.address.state} {siteConfig.address.zip}<br />{siteConfig.email} | {siteConfig.phone}</p>
        <p className="text-sm text-[var(--text-muted)] mt-8">See also: <a href="/terms" className="link-underline text-[var(--accent)]">Terms of Service</a> | <a href="/cookie-policy" className="link-underline text-[var(--accent)]">Cookie Policy</a> | <a href="/returns" className="link-underline text-[var(--accent)]">Returns</a> | <a href="/prop65" className="link-underline text-[var(--accent)]">Prop 65 Warning</a></p>
      </div>
    </div>
  );
}