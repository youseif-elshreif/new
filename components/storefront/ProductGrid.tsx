"use client";

import { Alert } from "@/components/ui/Alert";
import { Button } from "@/components/ui/Button";
import { EmptyState } from "@/components/ui/EmptyState";
import { Skeleton } from "@/components/ui/Skeleton";
import { ProductCard } from "@/components/shared/ProductCard";
import { FaSearch } from "react-icons/fa";
import type { Product } from "@/types/product";
import { cn } from "@/lib/utils/cn";

export interface ProductGridProps {
  products: Product[];
  isLoading?: boolean;
  error?: string | null;
  onRetry?: () => void;
  skeletonCount?: number;
  emptyTitle?: string;
  emptyDescription?: string;
  emptyAction?: React.ReactNode;
  className?: string;
}

function ProductCardSkeleton() {
  return (
    <div className="flex flex-col gap-3">
      <Skeleton className="aspect-[3/4] w-full rounded-lg" />
      <Skeleton className="h-4 w-2/3" />
      <Skeleton className="h-4 w-1/3" />
    </div>
  );
}

export function ProductGrid({
  products,
  isLoading = false,
  error,
  onRetry,
  skeletonCount = 8,
  emptyTitle = "No results found",
  emptyDescription = "Try adjusting the filters or searching with different keywords.",
  emptyAction,
  className,
}: ProductGridProps) {
  if (isLoading) {
    return (
      <div
        aria-busy="true"
        aria-label="Loading products"
        className={cn("grid grid-cols-2 gap-4 md:grid-cols-3 lg:grid-cols-4", className)}
      >
        {Array.from({ length: skeletonCount }, (_, i) => (
          <ProductCardSkeleton key={i} />
        ))}
      </div>
    );
  }

  if (error) {
    return (
      <Alert variant="error" title="Failed to load products">
        <p>{error}</p>
        {onRetry && (
          <Button variant="outline" size="sm" onClick={onRetry} className="mt-2">
            Try again
          </Button>
        )}
      </Alert>
    );
  }

  if (products.length === 0) {
    return (
      <EmptyState
        icon={<FaSearch aria-hidden="true" className="size-7" />}
        title={emptyTitle}
        description={emptyDescription}
        action={emptyAction}
      />
    );
  }

  return (
    <div className={cn("grid grid-cols-2 gap-4 md:grid-cols-3 lg:grid-cols-4", className)}>
      {products.map((product) => (
        <ProductCard key={product.id} product={product} />
      ))}
    </div>
  );
}