import type { Metadata } from "next";
import { Suspense } from "react";
import {
  ProductsPageClient,
  ProductsPageFallback,
} from "@/components/storefront/ProductsPageClient";

export const metadata: Metadata = {
  title: "All Products | Pilot Store",
  description:
    "Browse the full collection of perfumes and clothing at Pilot Store — cash on delivery and fast nationwide shipping.",
};

export default function ProductsPage() {
  return (
    <Suspense fallback={<ProductsPageFallback />}>
      <ProductsPageClient pageTitle="All Products" />
    </Suspense>
  );
}