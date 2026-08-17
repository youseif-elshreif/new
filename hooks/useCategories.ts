"use client";

import { useCallback, useEffect, useState } from "react";
import { fetchCategories } from "@/lib/api/categories";
import type { CategoryCardData } from "@/types/category";

export interface UseCategoriesResult {
  items: CategoryCardData[];
  isLoading: boolean;
  error: string | null;
  retry: () => void;
}

export function useCategories(): UseCategoriesResult {
  const [items, setItems] = useState<CategoryCardData[]>([]);
  const [isLoading, setIsLoading] = useState(true);
  const [error, setError] = useState<string | null>(null);
  const [reloadKey, setReloadKey] = useState(0);

  useEffect(() => {
    let cancelled = false;
    setIsLoading(true);
    setError(null);

    fetchCategories()
      .then((data) => {
        if (!cancelled) setItems(data);
      })
      .catch((err: unknown) => {
        if (!cancelled) {
          setError(
            err instanceof Error ? err.message : "Failed to load categories",
          );
        }
      })
      .finally(() => {
        if (!cancelled) setIsLoading(false);
      });

    return () => {
      cancelled = true;
    };
  }, [reloadKey]);

  const retry = useCallback(() => setReloadKey((key) => key + 1), []);

  return { items, isLoading, error, retry };
}