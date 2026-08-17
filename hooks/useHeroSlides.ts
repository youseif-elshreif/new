"use client";

import { useCallback, useEffect, useState } from "react";
import { fetchHeroSlides } from "@/lib/api/heroSlides";
import type { HeroSlide } from "@/types/heroSlide";

export interface UseHeroSlidesResult {
  slides: HeroSlide[];
  isLoading: boolean;
  error: string | null;
  retry: () => void;
}

export function useHeroSlides(): UseHeroSlidesResult {
  const [slides, setSlides] = useState<HeroSlide[]>([]);
  const [isLoading, setIsLoading] = useState(true);
  const [error, setError] = useState<string | null>(null);
  const [reloadKey, setReloadKey] = useState(0);

  useEffect(() => {
    let cancelled = false;
    setIsLoading(true);
    setError(null);

    fetchHeroSlides()
      .then((data) => {
        if (!cancelled) setSlides(data);
      })
      .catch((err: unknown) => {
        if (!cancelled) {
          setError(
            err instanceof Error ? err.message : "Failed to load hero slides",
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

  return { slides, isLoading, error, retry };
}