"use client";

import { Alert } from "@/components/ui/Alert";
import { Button } from "@/components/ui/Button";

export interface ProductDetailsErrorProps {
  message?: string;
  onRetry: () => void;
}

export function ProductDetailsError({
  message,
  onRetry,
}: ProductDetailsErrorProps) {
  return (
    <div className="mx-auto flex w-full max-w-7xl flex-1 items-start px-4 py-16 sm:px-6">
      <Alert variant="error" title="Failed to load product">
        <p>{message ?? "Something went wrong while loading this product."}</p>
        <Button variant="outline" size="sm" onClick={onRetry} className="mt-2">
          Try again
        </Button>
      </Alert>
    </div>
  );
}