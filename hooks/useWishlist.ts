"use client";

import { useCallback, useEffect, useState } from "react";
import { loadWishlist, saveWishlist } from "@/lib/wishlist/storage";
import type { WishlistItem } from "@/types/wishlist";

export interface AddToWishlistInput {
  productId: string;
  slug: string;
  name: string;
  image: string;
  price: number;
  category: string;
}

export interface WishlistValue {
  items: WishlistItem[];
  isLoaded: boolean;
  totalCount: number;
  isWishlisted: (productId: string) => boolean;
  toggleItem: (input: AddToWishlistInput) => void;
  removeItem: (productId: string) => void;
}

export function useWishlistState(): WishlistValue {
  const [items, setItems] = useState<WishlistItem[]>([]);
  const [isLoaded, setIsLoaded] = useState(false);

  useEffect(() => {
    setItems(loadWishlist());
    setIsLoaded(true);
  }, []);

  const persist = useCallback((next: WishlistItem[]) => {
    setItems(next);
    saveWishlist(next);
  }, []);

  const isWishlisted = useCallback(
    (productId: string) => items.some((it) => it.productId === productId),
    [items],
  );

  const toggleItem = useCallback(
    (input: AddToWishlistInput) => {
      const exists = items.some((it) => it.productId === input.productId);
      const next = exists
        ? items.filter((it) => it.productId !== input.productId)
        : [
            ...items,
            {
              productId: input.productId,
              slug: input.slug,
              name: input.name,
              image: input.image,
              price: input.price,
              category: input.category,
            },
          ];
      persist(next);
    },
    [items, persist],
  );

  const removeItem = useCallback(
    (productId: string) => {
      persist(items.filter((it) => it.productId !== productId));
    },
    [items, persist],
  );

  const totalCount = items.length;

  return { items, isLoaded, totalCount, isWishlisted, toggleItem, removeItem };
}