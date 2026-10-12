# Browser-local accounts and payment marks

User approved local-only storage, no backend. Scope: local registration, login, logout, account profile and deletion; clearly disclose this browser/device only. Salted Web Crypto password derivation; no plaintext passwords or false server sessions. Existing APIs remain unavailable and are not called.

- [x] Add tested local-account storage/validation service and scoped session state.
- [x] Build accessible login/register/account forms with pending, error, success states and cross-links.
- [x] Restore desktop/mobile account navigation.
- [x] Restore Visa/Mastercard/AmEx/PayPal/Apple Pay marks in footer and checkout, labeled coming soon.
- [x] Update privacy/cookie local storage disclosure and keep accounts out of sitemap/indexing.
- [x] Run tests, type/lint, Linux production build and browser verification; deploy isolated new release and retain rollback.

User follow-up: checkout must follow Contact → Shipping → Review → Payment selection. Implement selectable planned payment methods, retain inputs on Back, disable final payment until a gateway is connected; no card collection or fake confirmation.


