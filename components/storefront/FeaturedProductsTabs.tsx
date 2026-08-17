"use client";

import Link from "next/link";
import { FaArrowRight } from "react-icons/fa";
import { Tabs } from "@/components/ui/Tabs";
import { Button } from "@/components/ui/Button";
import { ProductGrid } from "@/components/storefront/ProductGrid";
import { useFeaturedProducts } from "@/hooks/useFeaturedProducts";
import { CATEGORY, CATEGORY_LABELS } from "@/constants/categories";
import { ROUTES } from "@/constants/routes";
import { isPerfume } from "@/types/product";
import type { Product } from "@/types/product";
import type { Category } from "@/types/category";
import { cn } from "@/lib/utils/cn";

export interface FeaturedProductsTabsProps {
  products?: Product[];
  isLoading?: boolean;
  error?: string | null;
  onRetry?: () => void;
  limit?: number;
  className?: string;
}

export function FeaturedProductsTabs({
  products: productsProp,
  isLoading: isLoadingProp,
  error: errorProp,
  onRetry: onRetryProp,
  limit = 8,
  className,
}: FeaturedProductsTabsProps) {
  const {
    products: fetched,
    isLoading: fetching,
    error: fetchError,
    retry: fetchRetry,
  } = useFeaturedProducts(limit);

  const products = productsProp ?? fetched;
  const isLoading = isLoadingProp ?? fetching;
  const error = errorProp ?? fetchError;
  const retry = onRetryProp ?? fetchRetry;

  const tabs = [
    { value: "all", label: "All" },
    { value: CATEGORY.PERFUMES, label: CATEGORY_LABELS[CATEGORY.PERFUMES] },
    { value: CATEGORY.CLOTHING, label: CATEGORY_LABELS[CATEGORY.CLOTHING] },
  ];

  const filterByCategory = (category: string): Product[] => {
    if (category === "all") return products;
    if (category === CATEGORY.PERFUMES) {
      return products.filter((p) => isPerfume(p));
    }
    return products.filter((p) => p.category === CATEGORY.CLOTHING);
  };

  const viewAllHref = (category: string): string => {
    if (category === CATEGORY.PERFUMES || category === CATEGORY.CLOTHING) {
      return ROUTES.CATEGORY(category as Category);
    }
    return ROUTES.PRODUCTS;
  };

  return (
    <div className={cn("flex flex-col gap-6", className)}>
      <div className="flex items-end justify-between gap-4">
        <h2 className="text-2xl font-bold text-foreground">Featured Products</h2>
      </div>
      <Tabs items={tabs} defaultValue="all">
        {(activeCategory) => (
          <div className="flex flex-col gap-6">
            <ProductGrid
              products={filterByCategory(activeCategory).slice(0, limit)}
              isLoading={isLoading}
              error={error}
              onRetry={retry}
              emptyTitle="No featured products right now"
              emptyDescription="Check back soon — new products are on the way."
            />
            <div className="flex justify-center">
              <Link href={viewAllHref(activeCategory)}>
                <Button variant="outline" size="lg">
                  View All
                  <FaArrowRight aria-hidden="true" className="size-4" />
                </Button>
              </Link>
            </div>
          </div>
        )}
      </Tabs>
    </div>
  );
}