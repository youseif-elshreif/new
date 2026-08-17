"use client";

import { useMemo } from "react";
import { useProducts, type UseProductsResult } from "@/hooks/useProducts";

/**
 * Featured products for the home page — a capped slice of the product list.
 * Uses the same loading/error/retry shape as every other fetching hook.
 */
export function useFeaturedProducts(limit = 8): UseProductsResult {
  const { products, total, page, pageCount, isLoading, error, retry } =
    useProducts();

  const featured = useMemo(
    () => products.slice(0, limit),
    [products, limit],
  );

  return {
    products: featured,
    total,
    page,
    pageCount,
    isLoading,
    error,
    retry,
  };
}