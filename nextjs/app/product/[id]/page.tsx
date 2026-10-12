import { notFound } from "next/navigation";
import { products } from "@/lib/data/products";
import type { Metadata } from "next";
import ProductDetailClient from "./ProductDetailClient";

interface Props { params: Promise<{ id: string }>; }

export async function generateStaticParams() {
  return products.map((p) => ({ id: p.id }));
}

export async function generateMetadata({ params }: Props): Promise<Metadata> {
  const { id } = await params;
  const product = products.find((p) => p.id === id);
  if (!product) return { title: "Product Not Found" };
  return {
    title: `${product.title} — Vaylen Commerce`,
    description: product.description,
    alternates: { canonical: `https://vaylencommerce.com/product/${product.id}` },
    openGraph: { title: product.title, description: product.description, images: product.images.slice(0, 1) },
  };
}

export default async function ProductPage({ params }: Props) {
  const { id } = await params;
  const product = products.find((p) => p.id === id);
  if (!product) notFound();
  const jsonLd = {
    "@context": "https://schema.org", "@type": "Product",
    name: product.title, description: product.description,
  };

  return (
    <>
      <script type="application/ld+json" dangerouslySetInnerHTML={{ __html: JSON.stringify(jsonLd).replace(/</g, "\\u003c") }} />
      <ProductDetailClient product={product} />
    </>
  );
}