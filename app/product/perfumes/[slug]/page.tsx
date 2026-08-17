import type { Metadata } from "next";
import { notFound } from "next/navigation";
import { fetchProductBySlug, fetchProducts } from "@/lib/api/products";
import { ProductDetailsClient } from "@/components/storefront/ProductDetailsClient";
import { CATEGORY } from "@/constants/categories";

interface PageProps {
  params: Promise<{ slug: string }>;
}

export async function generateMetadata({ params }: PageProps): Promise<Metadata> {
  const { slug } = await params;
  const product = await fetchProductBySlug(slug, CATEGORY.PERFUMES);
  if (!product) return {};
  return {
    title: `${product.name} | Pilot Store`,
    description: product.longDescription.slice(0, 160),
    openGraph: product.images[0] ? { images: [product.images[0]] } : undefined,
  };
}

export default async function PerfumeDetailsPage({ params }: PageProps) {
  const { slug } = await params;
  const product = await fetchProductBySlug(slug, CATEGORY.PERFUMES);
  if (!product) notFound();

  const { items } = await fetchProducts({
    category: CATEGORY.PERFUMES,
    pageSize: 6,
  });
  const relatedProducts = items
    .filter((p) => p.id !== product.id)
    .slice(0, 4);

  return (
    <ProductDetailsClient product={product} relatedProducts={relatedProducts} />
  );
}