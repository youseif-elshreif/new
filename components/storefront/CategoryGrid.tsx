"use client";

import { CategoryCard } from "@/components/shared/CategoryCard";
import { Alert } from "@/components/ui/Alert";
import { Button } from "@/components/ui/Button";
import { EmptyState } from "@/components/ui/EmptyState";
import { Skeleton } from "@/components/ui/Skeleton";
import { useCategories } from "@/hooks/useCategories";
import type { CategoryCardData } from "@/types/category";
import { cn } from "@/lib/utils/cn";

export type CategoryCardItem = CategoryCardData;

export interface CategoryGridProps {
  items?: CategoryCardItem[];
  className?: string;
}

function CategoryCardSkeleton() {
  return <Skeleton className="aspect-[4/5] w-full rounded-xl" />;
}

export function CategoryGrid({ items: itemsProp, className }: CategoryGridProps) {
  const { items: fetched, isLoading, error, retry } = useCategories();
  const items = itemsProp ?? fetched;

  if (itemsProp === undefined && isLoading) {
    return (
      <div
        aria-busy="true"
        aria-label="Loading categories"
        className={cn("grid gap-4 sm:grid-cols-2", className)}
      >
        <CategoryCardSkeleton />
        <CategoryCardSkeleton />
      </div>
    );
  }

  if (itemsProp === undefined && error) {
    return (
      <Alert variant="error" title="Failed to load categories">
        <p>{error}</p>
        <Button variant="outline" size="sm" onClick={retry} className="mt-2">
          Try again
        </Button>
      </Alert>
    );
  }

  if (items.length === 0) {
    return (
      <EmptyState
        title="No categories yet"
        description="Categories will appear here once added."
      />
    );
  }

  return (
    <div className={cn("grid gap-4 sm:grid-cols-2", className)}>
      {items.map((item) => (
        <CategoryCard key={item.href} {...item} />
      ))}
    </div>
  );
}