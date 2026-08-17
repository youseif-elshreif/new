"use client";

import { useMemo, useState } from "react";
import { Group, Section } from "@/components/testing/Section";
import { ProductGrid } from "@/components/storefront/ProductGrid";
import {
  ProductFilters,
  type ProductFiltersValue,
} from "@/components/storefront/ProductFilters";
import { CategoryGrid } from "@/components/storefront/CategoryGrid";
import { FeaturedProductsTabs } from "@/components/storefront/FeaturedProductsTabs";
import { mockProducts } from "@/data/mock";
import { ROUTES } from "@/constants/routes";
import { isPerfume } from "@/types/product";

function FiltersDemo() {
  const [filters, setFilters] = useState<ProductFiltersValue>({
    category: "all",
    sort: "newest",
    priceRange: "any",
  });

  const products = useMemo(() => {
    let list = [...mockProducts];
    if (filters.category !== "all") {
      list = list.filter((p) => p.category === filters.category);
    }
    if (filters.priceRange === "under-500") {
      list = list.filter((p) => p.price < 500);
    } else if (filters.priceRange === "500-1000") {
      list = list.filter((p) => p.price >= 500 && p.price <= 1000);
    } else if (filters.priceRange === "over-1000") {
      list = list.filter((p) => p.price > 1000);
    }
    if (filters.sort === "price-asc") {
      list.sort((a, b) => a.price - b.price);
    } else if (filters.sort === "price-desc") {
      list.sort((a, b) => b.price - a.price);
    }
    return list;
  }, [filters]);

  return (
    <div className="flex w-full flex-col gap-4">
      <ProductFilters value={filters} onChange={setFilters} />
      <ProductGrid products={products} />
    </div>
  );
}

function ErrorStateDemo() {
  const [error, setError] = useState<string>("Failed to connect to the server — temporary network issue.");
  const [loading, setLoading] = useState(false);

  const handleRetry = () => {
    setLoading(true);
    setError("");
    window.setTimeout(() => {
      setLoading(false);
    }, 1200);
  };

  return (
    <div className="w-full">
      <ProductGrid
        products={[]}
        isLoading={loading}
        error={error}
        onRetry={handleRetry}
      />
    </div>
  );
}

export function StorefrontSection() {
  return (
    <Section title="Storefront">
      <Group title="ProductFilters" description="Live filtering: category + price + sort" column>
        <FiltersDemo />
      </Group>

      <Group title="ProductGrid — Success" column>
        <ProductGrid products={mockProducts} />
      </Group>

      <Group title="ProductGrid — Loading" column>
        <ProductGrid products={[]} isLoading skeletonCount={4} />
      </Group>

      <Group title="ProductGrid — Error" column>
        <ErrorStateDemo />
      </Group>

      <Group title="ProductGrid — Empty" column>
        <ProductGrid products={[]} />
      </Group>

      <Group title="CategoryGrid" column>
        <CategoryGrid
          items={[
            {
              name: "Perfumes",
              description: "Niche fragrances from the finest houses",
              image: "/placeholders/category-perfumes.svg",
              href: ROUTES.CATEGORY("perfumes"),
              productCount: mockProducts.filter((p) => isPerfume(p)).length,
            },
            {
              name: "Clothing",
              description: "Cotton clothing with modern cuts",
              image: "/placeholders/category-clothing.svg",
              href: ROUTES.CATEGORY("clothing"),
              productCount: mockProducts.length -
                mockProducts.filter((p) => isPerfume(p)).length,
            },
          ]}
        />
      </Group>

      <Group title="FeaturedProductsTabs" column>
        <FeaturedProductsTabs products={mockProducts} />
      </Group>
    </Section>
  );
}