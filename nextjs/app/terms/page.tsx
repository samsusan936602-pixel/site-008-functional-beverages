import { siteConfig } from "@/config/site";

export const metadata = { title: "Terms of Service — Tonic", description: "Terms of Service for Tonic functional beverages" };

export default function TermsPage() {
  return (
    <div className="max-w-3xl mx-auto px-4 sm:px-6 lg:px-8 py-16">
      <div className="copper-bar mb-4" />
      <h1 className="font-[var(--font-display)] text-4xl font-bold text-[var(--navy)] mb-2">Terms of Service</h1>
      <p className="text-sm text-[var(--text-muted)] mb-8">Last updated: July 30, 2026</p>
      <div className="prose-legal">
        <h2>1. Acceptance of Terms</h2>
        <p>By accessing or using tonic.shop, you agree to these Terms of Service. If you do not agree, do not use the site.</p>
        <h2>2. Eligibility</h2>
        <p>You must be at least 18 years old and a resident of the United States to place an order.</p>
        <h2>3. Products and Pricing</h2>
        <p>All products are functional beverages and dietary supplements. Product descriptions, ingredients, and specifications are provided for informational purposes. Prices are in USD and subject to change without notice. We reserve the right to limit quantities.</p>
        <h2>4. Orders</h2>
        <p>Orders are subject to acceptance and availability. We may refuse or cancel any order. If an order is canceled, we will refund the full amount. Order confirmation does not guarantee shipment.</p>
        <h2>5. Shipping</h2>
        <p>We ship within the United States only. See our <a href="/shipping" className="link-underline text-[var(--accent)]">Shipping Policy</a> for details.</p>
        <h2>6. Returns and Refunds</h2>
        <p>We offer a {siteConfig.returnsWindowDays}-day return window. See our <a href="/returns" className="link-underline text-[var(--accent)]">Returns Policy</a> and <a href="/refund" className="link-underline text-[var(--accent)]">Refund Policy</a>.</p>
        <h2>7. Payment</h2>
        <p>This is a development preview. No real payment is processed. When fully launched, payment will be handled by PCI-compliant processors (Visa, Mastercard, AMEX, Discover, PayPal, Apple Pay).</p>
        <h2>8. Intellectual Property</h2>
        <p>All content on this site — text, graphics, logos, images, and software — is owned by {siteConfig.legal.companyName} or licensed to us. You may not reproduce, distribute, or create derivative works without written permission.</p>
        <h2>9. User-Generated Content</h2>
        <p>If you submit reviews, comments, or other content, you grant us a non-exclusive, royalty-free, perpetual license to use, reproduce, and display that content. You represent that you own or have permission to use the content you submit.</p>
        <h2>10. User Accounts</h2>
        <p>You are responsible for maintaining the confidentiality of your account credentials and for all activity under your account. Notify us immediately of any unauthorized use.</p>
        <h2>11. Disclaimer of Warranties</h2>
        <p>Products are provided "as is" without warranties of any kind. We do not guarantee that products will achieve any specific result. Statements about products have not been evaluated by the FDA and are not intended to diagnose, treat, cure, or prevent any disease.</p>
        <h2>12. Limitation of Liability</h2>
        <p>To the maximum extent permitted by law, {siteConfig.legal.companyName} shall not be liable for any indirect, incidental, special, consequential, or punitive damages, including loss of profits, data, or goodwill. Total liability shall not exceed the amount paid for the product(s) giving rise to the claim.</p>
        <h2>13. Indemnification</h2>
        <p>You agree to indemnify and hold harmless {siteConfig.legal.companyName} from claims, damages, and expenses arising from your use of the site or violation of these Terms.</p>
        <h2>14. Force Majeure</h2>
        <p>We are not liable for delays or failures caused by acts of God, natural disasters, pandemics, war, terrorism, labor disputes, supply chain disruptions, or other events beyond our reasonable control.</p>
        <h2>15. Arbitration Agreement</h2>
        <p>Any dispute arising from these Terms or your use of the site shall be resolved by binding arbitration administered by JAMS (Judicial Arbitration and Mediation Services) under its Streamlined Arbitration Rules. The arbitration shall take place in {siteConfig.legal.state}. The arbitrator's award shall be final and judgment may be entered in any court of competent jurisdiction.</p>
        <h2>16. Class Action Waiver</h2>
        <p>You and {siteConfig.legal.companyName} agree that each party may bring claims against the other only in an individual capacity and not as a plaintiff or class member in any class, consolidated, or representative action. The parties waive the right to participate in a class action.</p>
        <h2>17. Governing Law and FAA</h2>
        <p>These Terms are governed by the laws of {siteConfig.legal.governingLaw}. The Federal Arbitration Act (FAA) applies to the arbitration provision. Any court of competent jurisdiction may compel arbitration and enforce the arbitration award.</p>
        <h2>18. Subscriptions</h2>
        <p>Subscribe & Save orders automatically renew at the selected interval until canceled. You may cancel at any time through your account or by contacting support. Cancellations take effect before the next billing cycle.</p>
        <h2>19. Health Disclaimer</h2>
        <p>Consult your healthcare provider before using any functional beverage or supplement, especially if pregnant, nursing, taking medication, or managing a health condition. Discontinue use and consult a doctor if adverse reactions occur.</p>
        <h2>20. Prop 65 Warning</h2>
        <p>Some products may contain chemicals known to the State of California to cause cancer or birth defects. See our <a href="/prop65" className="link-underline text-[var(--accent)]">Prop 65 Warning</a> page.</p>
        <h2>21. Accessibility</h2>
        <p>We strive to meet WCAG 2.1 AA standards. See our <a href="/accessibility" className="link-underline text-[var(--accent)]">Accessibility Statement</a>.</p>
        <h2>22. Privacy</h2>
        <p>See our <a href="/privacy" className="link-underline text-[var(--accent)]">Privacy Policy</a> for how we handle your data.</p>
        <h2>23. Changes to Terms</h2>
        <p>We may update these Terms. Material changes will be posted on this page with an updated date. Continued use after changes constitutes acceptance.</p>
        <h2>24. Severability</h2>
        <p>If any provision of these Terms is found to be unenforceable or invalid by a court or arbitrator, the remaining provisions shall remain in full force and effect. The unenforceable provision shall be modified to the minimum extent necessary to make it enforceable.</p>
        <h2>25. Waiver</h2>
        <p>Our failure to enforce any right or provision of these Terms shall not constitute a waiver of that right or provision. No waiver shall be effective unless in writing and signed by an authorized representative of {siteConfig.legal.companyName}.</p>
        <h2>26. Entire Agreement</h2>
        <p>These Terms, together with our Privacy Policy, Shipping Policy, Returns Policy, Refund Policy, and Warranty, constitute the entire agreement between you and {siteConfig.legal.companyName} regarding your use of this site. Any prior agreements are superseded.</p>
        <h2>27. Survival</h2>
        <p>Provisions that by their nature should survive termination shall survive, including: intellectual property ownership, limitation of liability, indemnification, arbitration, and warranty disclaimers.</p>
        <h2>28. Assignment</h2>
        <p>You may not assign or transfer these Terms or your account without our written consent. We may assign these Terms without restriction.</p>
        <h2>29. Contact</h2>
        <p>{siteConfig.legal.companyName}<br />{siteConfig.address.street}<br />{siteConfig.address.city}, {siteConfig.address.state} {siteConfig.address.zip}<br />{siteConfig.email} | {siteConfig.phone}</p>
        <p className="text-sm text-[var(--text-muted)] mt-8">See also: <a href="/privacy" className="link-underline text-[var(--accent)]">Privacy Policy</a> | <a href="/shipping" className="link-underline text-[var(--accent)]">Shipping</a> | <a href="/returns" className="link-underline text-[var(--accent)]">Returns</a> | <a href="/warranty" className="link-underline text-[var(--accent)]">Warranty</a> | <a href="/prop65" className="link-underline text-[var(--accent)]">Prop 65 Warning</a></p>
      </div>
    </div>
  );
}