import { MetadataRoute } from "next";
import { products } from "@/lib/data/products";
import { siteConfig } from "@/config/site";

export default function sitemap(): MetadataRoute.Sitemap {
  const staticRoutes = ["", "/shop", "/about", "/contact", "/faq", "/serving-guide", "/cart", "/checkout", "/privacy", "/terms", "/refund", "/returns", "/shipping", "/warranty", "/accessibility", "/cookie-policy", "/prop65"];
  const productRoutes = products.map((p) => `/product/${p.id}`);
  return [...staticRoutes, ...productRoutes].map((path) => ({
    url: `${siteConfig.url}${path}`,
    lastModified: new Date(),
    changeFrequency: "weekly" as const,
    priority: path === "" ? 1 : path.startsWith("/product/") ? 0.6 : 0.8,
  }));
}