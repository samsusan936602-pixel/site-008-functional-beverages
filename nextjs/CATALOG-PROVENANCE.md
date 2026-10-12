# Catalog provenance and launch limitations

## 2026-10-09 merchant update

The active catalog now contains 149 products. At the merchant's request, 26 peptide/collagen/related gelatin listings were removed under a conservative processor-compliance scope. Eight non-peptide products were repriced to USD 74.99–79.99. Current prices are merchant-set sale prices; the older historical-price notes below describe the original import. Payment is now enabled through the separately documented production gateway. Historical paid orders are retained, while pending checkout sessions revalidate availability and price. Details: ../ops/CATALOG-UPDATE-20261009-zh.md.

## Historical import and launch notes


Reviewed September 14, 2026.

- fetch-products.cjs, fetch-more.cjs, and fetch-gut.cjs retrieve public Shopify JSON catalogs, including third-party titles, descriptions, images, variant prices, and availability snapshots. The source store domain is not preserved per exported product, so a complete product-to-source mapping cannot be verified from the exported catalog alone.
- Category assignment is keyword based and can misclassify products. Catalog availability is not Vaylen inventory or a supplier allocation. Pricing is a historical source value, not a live quote.
- The former enrich-products.cjs generated identical ingredient lists, dose/specification facts, and internal SKU values for each category. These were not product-level source facts. Generated materials/specs and ratings/reviews have been cleared; the unsafe enrichment command is now disabled. Internal references use VAY. The ambiguous 30-Day Supply transformation was reverted to 30 Count.
- Product shipping text was a generic importer default. It now describes checkout estimates and unavailable order placement. No merchant-brand ownership or purchasable offer is asserted in product structured data.
- Original manufacturer descriptions and images remain third-party content. Product identity, current labels/allergens, category fit, resale authorization, image/content usage rights, supplier availability, fulfillment terms, and final prices require independent confirmation before enabling payments. No supplier or license relationship was inferred.
- Checkout currently provides contact, shipping, and review steps. No card fields, payment submission, order creation, or confirmation are enabled. Contact/shipping details remain page state; only cart contents persist locally.

- Final copy audit removed five source-store promotional bundle listings, stripped embedded stylesheet text and source-store shipping/wholesale offers, and marked the sampler variant unavailable pending bundle verification. Catalog now contains 175 items. Returns metadata matches the current support-only policy.

