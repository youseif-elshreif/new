"use client";

import { useMemo } from "react";
import Link from "next/link";
import { ProductGrid } from "@/components/storefront/ProductGrid";
import { Button } from "@/components/ui/Button";
import { useWishlist } from "@/context/WishlistContext";
import { useProducts } from "@/hooks/useProducts";
import { ROUTES } from "@/constants/routes";

export function FavoritesPageClient() {
  const { items, isLoaded, totalCount } = useWishlist();
  const { products, isLoading } = useProducts();

  const favoriteProducts = useMemo(
    () => products.filter((p) => items.some((w) => w.productId === p.id)),
    [products, items],
  );

  const loading = !isLoaded || isLoading;

  return (
    <div className="mx-auto flex w-full max-w-7xl flex-1 flex-col gap-8 px-4 py-8 sm:px-6">
      <h1 className="text-3xl font-bold text-foreground">
        Favorites
        {totalCount > 0 && (
          <span className="text-lg font-medium text-muted-foreground">
            {" "}
            ({totalCount})
          </span>
        )}
      </h1>

      <ProductGrid
        products={favoriteProducts}
        isLoading={loading}
        skeletonCount={4}
        emptyTitle="No favorites yet"
        emptyDescription="Tap the heart on any product to save it here for later."
        emptyAction={
          <Link href={ROUTES.PRODUCTS}>
            <Button size="lg">Browse Products</Button>
          </Link>
        }
      />
    </div>
  );
}