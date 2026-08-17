"use client";

import { CATEGORY, CATEGORY_LABELS } from "@/constants/categories";
import type { Category } from "@/types/category";
import type { ProductSort, PriceRange } from "@/types/filters";
import { cn } from "@/lib/utils/cn";

export type { ProductSort, PriceRange };

export interface ProductFiltersValue {
  category: Category | "all";
  sort: ProductSort;
  priceRange: PriceRange;
}

export interface ProductFiltersProps {
  value: ProductFiltersValue;
  onChange: (value: ProductFiltersValue) => void;
  showCategoryFilter?: boolean;
  className?: string;
}

const priceRangeLabels: Record<PriceRange, string> = {
  any: "Any price",
  "under-500": "Under EGP 500",
  "500-1000": "EGP 500 - 1000",
  "over-1000": "Over EGP 1000",
};

export function ProductFilters({
  value,
  onChange,
  showCategoryFilter = true,
  className,
}: ProductFiltersProps) {
  const categories: ("all" | Category)[] = [
    "all",
    CATEGORY.PERFUMES,
    CATEGORY.CLOTHING,
  ];

  return (
    <div
      className={cn(
        "flex flex-col gap-4 rounded-xl border border-border bg-surface p-4",
        className,
      )}
    >
      {showCategoryFilter && (
        <div>
          <span className="text-sm font-semibold text-foreground">Category</span>
          <div className="mt-2 flex flex-wrap gap-2">
            {categories.map((cat) => (
              <button
                key={cat}
                type="button"
                aria-pressed={value.category === cat}
                onClick={() => onChange({ ...value, category: cat })}
                className={cn(
                  "h-10 cursor-pointer rounded-lg px-4 text-sm font-medium transition-colors",
                  value.category === cat
                    ? "bg-primary text-primary-foreground"
                    : "border border-border bg-surface text-muted-foreground hover:border-foreground hover:text-foreground",
                )}
              >
                {cat === "all" ? "All" : CATEGORY_LABELS[cat]}
              </button>
            ))}
          </div>
        </div>
      )}

      <div className="grid gap-4 sm:grid-cols-2">
        <label className="flex flex-col gap-1.5">
          <span className="text-sm font-medium text-foreground">Price</span>
          <select
            value={value.priceRange}
            onChange={(e) =>
              onChange({ ...value, priceRange: e.target.value as PriceRange })
            }
            className="h-11 cursor-pointer rounded-lg border border-border bg-surface px-3 text-sm text-foreground focus:ring-2 focus:ring-accent/40 focus:outline-none"
          >
            {(Object.keys(priceRangeLabels) as PriceRange[]).map((range) => (
              <option key={range} value={range}>
                {priceRangeLabels[range]}
              </option>
            ))}
          </select>
        </label>

        <label className="flex flex-col gap-1.5">
          <span className="text-sm font-medium text-foreground">Sort</span>
          <select
            value={value.sort}
            onChange={(e) =>
              onChange({ ...value, sort: e.target.value as ProductSort })
            }
            className="h-11 cursor-pointer rounded-lg border border-border bg-surface px-3 text-sm text-foreground focus:ring-2 focus:ring-accent/40 focus:outline-none"
          >
            <option value="newest">Newest</option>
            <option value="price-asc">Price: Low to High</option>
            <option value="price-desc">Price: High to Low</option>
          </select>
        </label>
      </div>
    </div>
  );
}