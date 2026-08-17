"use client";

import { useCallback, useState } from "react";
import { createOrder, type CreateOrderInput } from "@/lib/api/orders";
import type { Order } from "@/types/order";

export interface UseCreateOrderResult {
  order: Order | null;
  isSubmitting: boolean;
  error: string | null;
  submit: (input: CreateOrderInput) => Promise<Order | null>;
}

export function useCreateOrder(): UseCreateOrderResult {
  const [order, setOrder] = useState<Order | null>(null);
  const [isSubmitting, setIsSubmitting] = useState(false);
  const [error, setError] = useState<string | null>(null);

  const submit = useCallback(async (input: CreateOrderInput) => {
    setIsSubmitting(true);
    setError(null);
    try {
      const created = await createOrder(input);
      setOrder(created);
      return created;
    } catch (err: unknown) {
      setError(
        err instanceof Error ? err.message : "Failed to place your order",
      );
      return null;
    } finally {
      setIsSubmitting(false);
    }
  }, []);

  return { order, isSubmitting, error, submit };
}