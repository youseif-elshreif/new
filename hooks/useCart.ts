"use client";

import { useCallback, useEffect, useMemo, useState } from "react";
import { loadCart, saveCart } from "@/lib/cart/storage";
import type { CartItem } from "@/types/cart";
import type { Category } from "@/types/category";

export interface AddToCartInput {
  productId: string;
  slug: string;
  name: string;
  image: string;
  price: number;
  quantity?: number;
  category: Category;
  selectedSize?: string;
  selectedColor?: string;
}

export interface CartValue {
  items: CartItem[];
  isLoaded: boolean;
  totalCount: number;
  subtotal: number;
  addItem: (input: AddToCartInput) => void;
  removeItem: (
    productId: string,
    selectedSize?: string,
    selectedColor?: string,
  ) => void;
  updateQuantity: (
    productId: string,
    selectedSize: string | undefined,
    selectedColor: string | undefined,
    quantity: number,
  ) => void;
  clearCart: () => void;
}

export function useCartState(): CartValue {
  const [items, setItems] = useState<CartItem[]>([]);
  const [isLoaded, setIsLoaded] = useState(false);

  useEffect(() => {
    setItems(loadCart());
    setIsLoaded(true);
  }, []);

  const persist = useCallback((next: CartItem[]) => {
    setItems(next);
    saveCart(next);
  }, []);

  const addItem = useCallback(
    (input: AddToCartInput) => {
      const existing = items.find(
        (it) =>
          it.productId === input.productId &&
          it.selectedSize === input.selectedSize &&
          it.selectedColor === input.selectedColor,
      );

      let next: CartItem[];
      if (existing) {
        next = items.map((it) =>
          it === existing
            ? { ...it, quantity: it.quantity + (input.quantity ?? 1) }
            : it,
        );
      } else {
        next = [
          ...items,
          {
            productId: input.productId,
            slug: input.slug,
            name: input.name,
            image: input.image,
            price: input.price,
            quantity: input.quantity ?? 1,
            category: input.category,
            selectedSize: input.selectedSize,
            selectedColor: input.selectedColor,
          },
        ];
      }
      persist(next);
    },
    [items, persist],
  );

  const removeItem = useCallback(
    (productId: string, selectedSize?: string, selectedColor?: string) => {
      const next = items.filter(
        (it) =>
          !(
            it.productId === productId &&
            it.selectedSize === selectedSize &&
            it.selectedColor === selectedColor
          ),
      );
      persist(next);
    },
    [items, persist],
  );

  const updateQuantity = useCallback(
    (
      productId: string,
      selectedSize: string | undefined,
      selectedColor: string | undefined,
      quantity: number,
    ) => {
      const next = items.map((it) =>
        it.productId === productId &&
        it.selectedSize === selectedSize &&
        it.selectedColor === selectedColor
          ? { ...it, quantity: Math.max(1, quantity) }
          : it,
      );
      persist(next);
    },
    [items, persist],
  );

  const clearCart = useCallback(() => {
    persist([]);
  }, [persist]);

  const totalCount = useMemo(
    () => items.reduce((sum, it) => sum + it.quantity, 0),
    [items],
  );

  const subtotal = useMemo(
    () => items.reduce((sum, it) => sum + it.price * it.quantity, 0),
    [items],
  );

  return {
    items,
    isLoaded,
    totalCount,
    subtotal,
    addItem,
    removeItem,
    updateQuantity,
    clearCart,
  };
}