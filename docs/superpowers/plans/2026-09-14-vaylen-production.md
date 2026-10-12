# Vaylen production deployment plan

Goal: Deploy vaylencommerce.com on the existing Alibaba instance, with Cloudflare inbound forwarding and Brevo outbound authentication.
Architecture: Isolated Next.js standalone service on loopback port 3208, Nginx TLS virtual host, Cloudflare proxy; support-only forwarding to the approved Gmail address.

- [x] Update nextjs/config/site.ts and public brand references to VAYLEN COMMERCE LLC, approved address/domain/support email. Exclude personal and tax identifiers from public code.
- [x] Preserve checkout contact/shipping/review; disable final payment truthfully until a provider is configured. Remove fake authentication, contact/newsletter success, fabricated reviews and placeholder company claims.
- [x] Audit catalog provenance and report limitations; preserve source product data without fabricating stock.
- [x] Build standalone Linux artifact and run lint/type checks plus browser verification.
- [x] Back up Cloudflare state and create the currently empty zone DNS records. Disable AI blocking and bot fight mode.
- [x] Configure verified Gmail destination, support-only forwarding, routing MX/SPF. Create/authenticate Brevo domain with returned records.
- [x] Install separate service and Nginx virtual host, obtain HTTPS certificates, validate and reload Nginx.
- [x] Verify public site, crawler access, authoritative DNS and provider verification status; deliver DNS inventory and Gmail SMTP handoff.

User approved the architecture and deployment. Follow-up explicitly requests normal checkout pages with actual payment added later. No live charge or fake order is permitted.

