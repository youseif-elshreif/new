"use client";

import { useCallback, useState } from "react";
import {
  sendContactMessage,
  type SendContactMessageInput,
} from "@/lib/api/contact";

export interface UseContactResult {
  isSubmitting: boolean;
  error: string | null;
  submit: (input: SendContactMessageInput) => Promise<boolean>;
}

export function useContact(): UseContactResult {
  const [isSubmitting, setIsSubmitting] = useState(false);
  const [error, setError] = useState<string | null>(null);

  const submit = useCallback(async (input: SendContactMessageInput) => {
    setIsSubmitting(true);
    setError(null);
    try {
      await sendContactMessage(input);
      return true;
    } catch (err: unknown) {
      setError(
        err instanceof Error ? err.message : "Failed to send your message",
      );
      return false;
    } finally {
      setIsSubmitting(false);
    }
  }, []);

  return { isSubmitting, error, submit };
}