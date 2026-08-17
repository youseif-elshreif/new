"use client";

import { useCallback, useEffect, useState } from "react";
import {
  fetchProducts,
  type ProductQueryParams,
} from "@/lib/api/products";
import type { Product } from "@/types/product";

export interface UseProductsResult {
  products: Product[];
  total: number;
  page: number;
  pageCount: number;
  isLoading: boolean;
  error: string | null;
  retry: () => void;
}

export function useProducts(query: ProductQueryParams = {}): UseProductsResult {
  const {
    category,
    sort,
    minPrice,
    maxPrice,
    page = 1,
    pageSize = 12,
  } = query;

  const [products, setProducts] = useState<Product[]>([]);
  const [total, setTotal] = useState(0);
  const [currentPage, setCurrentPage] = useState(1);
  const [pageCount, setPageCount] = useState(1);
  const [isLoading, setIsLoading] = useState(true);
  const [error, setError] = useState<string | null>(null);
  const [reloadKey, setReloadKey] = useState(0);

  useEffect(() => {
    let cancelled = false;
    setIsLoading(true);
    setError(null);

    fetchProducts({ category, sort, minPrice, maxPrice, page, pageSize })
      .then((result) => {
        if (!cancelled) {
          setProducts(result.items);
          setTotal(result.total);
          setCurrentPage(result.page);
          setPageCount(result.pageCount);
        }
      })
      .catch((err: unknown) => {
        if (!cancelled) {
          setError(
            err instanceof Error ? err.message : "Failed to load products",
          );
        }
      })
      .finally(() => {
        if (!cancelled) setIsLoading(false);
      });

    return () => {
      cancelled = true;
    };
  }, [category, sort, minPrice, maxPrice, page, pageSize, reloadKey]);

  const retry = useCallback(() => setReloadKey((key) => key + 1), []);

  return {
    products,
    total,
    page: currentPage,
    pageCount,
    isLoading,
    error,
    retry,
  };
}