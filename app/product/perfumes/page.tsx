import type { Metadata } from "next";
import { Suspense } from "react";
import {
  ProductsPageClient,
  ProductsPageFallback,
} from "@/components/storefront/ProductsPageClient";
import { CATEGORY } from "@/constants/categories";

export const metadata: Metadata = {
  title: "Perfumes | Pilot Store",
  description:
    "Shop our curated selection of niche perfumes — oriental and French fragrances with cash on delivery.",
};

export default function PerfumesPage() {
  return (
    <Suspense fallback={<ProductsPageFallback />}>
      <ProductsPageClient
        fixedCategory={CATEGORY.PERFUMES}
        pageTitle="Perfumes"
      />
    </Suspense>
  );
}