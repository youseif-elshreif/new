import { formatPrice } from "@/lib/utils/formatPrice";
import { cn } from "@/lib/utils/cn";

export interface PriceTagProps {
  price: number;
  compareAtPrice?: number;
  size?: "sm" | "md";
  className?: string;
}

export function PriceTag({
  price,
  compareAtPrice,
  size = "md",
  className,
}: PriceTagProps) {
  const discountPercent =
    compareAtPrice && compareAtPrice > price
      ? Math.round((1 - price / compareAtPrice) * 100)
      : undefined;

  return (
    <div className={cn("flex flex-wrap items-baseline gap-2", className)}>
      <span
        className={cn(
          "font-bold text-foreground",
          size === "md" ? "text-lg" : "text-sm",
        )}
      >
        {formatPrice(price)}
      </span>
      {compareAtPrice && compareAtPrice > price && (
        <>
          <span className="text-sm text-muted-foreground line-through">
            {formatPrice(compareAtPrice)}
          </span>
          {discountPercent !== undefined && (
            <span
              className={cn(
                "font-semibold text-accent",
                size === "md" ? "text-xs" : "text-[11px]",
              )}
            >
              {discountPercent}% off
            </span>
          )}
        </>
      )}
    </div>
  );
}