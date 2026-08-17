"use client";

import { useCallback, useEffect, useState } from "react";
import { fetchProductBySlug } from "@/lib/api/products";
import type { Category } from "@/types/category";
import type { Product } from "@/types/product";

export interface UseProductResult {
  product: Product | null;
  isLoading: boolean;
  error: string | null;
  retry: () => void;
}

export function useProduct(slug: string, category?: Category): UseProductResult {
  const [product, setProduct] = useState<Product | null>(null);
  const [isLoading, setIsLoading] = useState(true);
  const [error, setError] = useState<string | null>(null);
  const [reloadKey, setReloadKey] = useState(0);

  useEffect(() => {
    let cancelled = false;
    setIsLoading(true);
    setError(null);

    fetchProductBySlug(slug, category)
      .then((data) => {
        if (!cancelled) setProduct(data);
      })
      .catch((err: unknown) => {
        if (!cancelled) {
          setError(
            err instanceof Error ? err.message : "Failed to load product",
          );
        }
      })
      .finally(() => {
        if (!cancelled) setIsLoading(false);
      });

    return () => {
      cancelled = true;
    };
  }, [slug, category, reloadKey]);

  const retry = useCallback(() => setReloadKey((key) => key + 1), []);

  return { product, isLoading, error, retry };
}