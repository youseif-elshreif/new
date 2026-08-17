"use client";

import { cn } from "@/lib/utils/cn";

export interface SizeSelectorProps {
  sizes: string[];
  selected?: string;
  onSelect?: (size: string) => void;
  label?: string;
  className?: string;
}

export function SizeSelector({
  sizes,
  selected,
  onSelect,
  label,
  className,
}: SizeSelectorProps) {
  return (
    <div className={cn("flex flex-col gap-2", className)}>
      {label && (
        <span className="text-xs font-medium text-muted-foreground">
          {label}
        </span>
      )}
      <div className="flex flex-wrap gap-2" role="group" aria-label={label ?? "Select size"}>
        {sizes.map((size) => (
          <button
            key={size}
            type="button"
            onClick={onSelect ? () => onSelect(size) : undefined}
            aria-pressed={onSelect ? selected === size : undefined}
            className={cn(
              "flex h-11 min-w-11 cursor-pointer items-center justify-center rounded-lg border px-3 text-sm font-medium transition-colors",
              selected === size
                ? "border-primary bg-primary text-primary-foreground"
                : "border-border bg-surface text-foreground hover:border-foreground",
              !onSelect && "cursor-default",
            )}
          >
            {size}
          </button>
        ))}
      </div>
    </div>
  );
}