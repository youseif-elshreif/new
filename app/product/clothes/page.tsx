import type { Metadata } from "next";
import { Suspense } from "react";
import {
  ProductsPageClient,
  ProductsPageFallback,
} from "@/components/storefront/ProductsPageClient";
import { CATEGORY } from "@/constants/categories";

export const metadata: Metadata = {
  title: "Clothes | Pilot Store",
  description:
    "Shop our clothes collection — cotton tees, hoodies and polos in modern cuts with cash on delivery.",
};

export default function ClothesPage() {
  return (
    <Suspense fallback={<ProductsPageFallback />}>
      <ProductsPageClient
        fixedCategory={CATEGORY.CLOTHING}
        pageTitle="Clothes"
      />
    </Suspense>
  );
}