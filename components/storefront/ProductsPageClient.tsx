"use client";

import { useCallback } from "react";
import { useRouter, useSearchParams } from "next/navigation";
import { Breadcrumb } from "@/components/shared/Breadcrumb";
import {
  ProductFilters,
  type ProductFiltersValue,
  type PriceRange,
  type ProductSort,
} from "@/components/storefront/ProductFilters";
import { ProductGrid } from "@/components/storefront/ProductGrid";
import { Pagination } from "@/components/ui/Pagination";
import { Spinner } from "@/components/ui/Spinner";
import { Button } from "@/components/ui/Button";
import { useProducts } from "@/hooks/useProducts";
import { CATEGORY } from "@/constants/categories";
import { ROUTES } from "@/constants/routes";
import type { Category } from "@/types/category";

export interface ProductsPageClientProps {
  fixedCategory?: Category;
  pageTitle: string;
}

const PAGE_SIZE = 6;

const PRICE_RANGE_PARAMS: Record<
  PriceRange,
  { minPrice?: number; maxPrice?: number }
> = {
  any: {},
  "under-500": { maxPrice: 500 },
  "500-1000": { minPrice: 500, maxPrice: 1000 },
  "over-1000": { minPrice: 1000 },
};

function paramsToPriceRange(
  minPrice: number | null,
  maxPrice: number | null,
): PriceRange {
  if (minPrice != null && maxPrice != null) return "500-1000";
  if (maxPrice != null) return "under-500";
  if (minPrice != null) return "over-1000";
  return "any";
}

function parseNumber(value: string | null): number | undefined {
  if (value == null) return undefined;
  const parsed = Number(value);
  return Number.isFinite(parsed) ? parsed : undefined;
}

function isCategory(value: string | null): value is Category {
  return value === CATEGORY.PERFUMES || value === CATEGORY.CLOTHING;
}

export function ProductsPageFallback() {
  return (
    <div className="flex min-h-[50vh] items-center justify-center">
      <Spinner size="lg" />
    </div>
  );
}

export function ProductsPageClient({
  fixedCategory,
  pageTitle,
}: ProductsPageClientProps) {
  const router = useRouter();
  const searchParams = useSearchParams();

  const rawCategory = searchParams.get("category");
  const category: Category | "all" = fixedCategory
    ? fixedCategory
    : isCategory(rawCategory)
      ? rawCategory
      : "all";

  const rawSort = searchParams.get("sort");
  const sort: ProductSort =
    rawSort === "price-asc" || rawSort === "price-desc" ? rawSort : "newest";

  const minPrice = parseNumber(searchParams.get("minPrice"));
  const maxPrice = parseNumber(searchParams.get("maxPrice"));
  const priceRange = paramsToPriceRange(minPrice ?? null, maxPrice ?? null);

  const rawPage = parseNumber(searchParams.get("page"));
  const page = rawPage != null && rawPage > 0 ? rawPage : 1;

  const { products, pageCount, isLoading, error, retry } = useProducts({
    category: fixedCategory ?? (category === "all" ? undefined : category),
    sort,
    minPrice,
    maxPrice,
    page,
    pageSize: PAGE_SIZE,
  });

  const updateSearchParams = useCallback(
    (updates: Record<string, string | undefined>) => {
      const params = new URLSearchParams(searchParams.toString());
      const updatingPage = updates.page !== undefined;

      for (const [key, value] of Object.entries(updates)) {
        if (value === undefined || value === "") {
          params.delete(key);
        } else {
          params.set(key, value);
        }
      }

      if (!updatingPage) {
        params.delete("page");
      }

      router.push(`?${params.toString()}`);
    },
    [searchParams, router],
  );

  const handleFiltersChange = (value: ProductFiltersValue) => {
    const price = PRICE_RANGE_PARAMS[value.priceRange];
    updateSearchParams({
      category: fixedCategory ? undefined : value.category === "all" ? undefined : value.category,
      sort: value.sort === "newest" ? undefined : value.sort,
      minPrice: price.minPrice?.toString(),
      maxPrice: price.maxPrice?.toString(),
    });
  };

  const handlePageChange = (nextPage: number) => {
    updateSearchParams({ page: nextPage <= 1 ? undefined : nextPage.toString() });
  };

  const resetFilters = () => {
    router.push(ROUTES.PRODUCTS);
  };

  const hasActiveFilters =
    category !== "all" || sort !== "newest" || priceRange !== "any";

  const emptyTitle = hasActiveFilters
    ? "No products match the selected filters"
    : fixedCategory
      ? "No products in this category yet"
      : "No products yet";

  const emptyDescription = hasActiveFilters
    ? "Try adjusting the filters or resetting them to see more products."
    : "Check back soon — new products are on the way.";

  return (
    <div className="mx-auto flex w-full max-w-7xl flex-1 flex-col gap-6 px-4 py-8 sm:px-6">
      <div className="flex flex-col gap-3">
        <Breadcrumb
          items={[
            { label: "Home", href: ROUTES.HOME },
            { label: pageTitle },
          ]}
        />
        <h1 className="text-3xl font-bold text-foreground">{pageTitle}</h1>
      </div>

      <ProductFilters
        value={{ category, sort, priceRange }}
        onChange={handleFiltersChange}
        showCategoryFilter={!fixedCategory}
      />

      <ProductGrid
        products={products}
        isLoading={isLoading}
        error={error}
        onRetry={retry}
        emptyTitle={emptyTitle}
        emptyDescription={emptyDescription}
        emptyAction={
          hasActiveFilters ? (
            <Button variant="outline" size="sm" onClick={resetFilters}>
              Reset filters
            </Button>
          ) : undefined
        }
      />

      <Pagination page={page} pageCount={pageCount} onChange={handlePageChange} />
    </div>
  );
}