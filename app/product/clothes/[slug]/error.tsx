"use client";

import { ProductDetailsError } from "@/components/storefront/ProductDetailsError";

export default function Error({
  error,
  reset,
}: {
  error: Error & { digest?: string };
  reset: () => void;
}) {
  return <ProductDetailsError message={error.message} onRetry={reset} />;
}