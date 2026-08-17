"use client";

import { FaMinus, FaPlus } from "react-icons/fa";
import { cn } from "@/lib/utils/cn";

export interface QuantityStepperProps {
  value: number;
  onChange: (value: number) => void;
  min?: number;
  max?: number;
  className?: string;
}

export function QuantityStepper({
  value,
  onChange,
  min = 1,
  max,
  className,
}: QuantityStepperProps) {
  const clamp = (next: number) => {
    const bounded = Math.max(min, next);
    return max !== undefined ? Math.min(max, bounded) : bounded;
  };

  return (
    <div
      className={cn(
        "inline-flex items-center rounded-lg border border-border bg-surface",
        className,
      )}
    >
      <button
        type="button"
        onClick={() => onChange(clamp(value + 1))}
        disabled={max !== undefined && value >= max}
        aria-label="Increase quantity"
        className="flex size-11 cursor-pointer items-center justify-center rounded-e-lg text-foreground transition-colors hover:bg-muted disabled:cursor-not-allowed disabled:opacity-40"
      >
        <FaPlus aria-hidden="true" className="size-3.5" />
      </button>
      <output
        aria-live="polite"
        className="min-w-10 text-center text-sm font-semibold"
      >
        {value}
      </output>
      <button
        type="button"
        onClick={() => onChange(clamp(value - 1))}
        disabled={value <= min}
        aria-label="Decrease quantity"
        className="flex size-11 cursor-pointer items-center justify-center rounded-s-lg text-foreground transition-colors hover:bg-muted disabled:cursor-not-allowed disabled:opacity-40"
      >
        <FaMinus aria-hidden="true" className="size-3.5" />
      </button>
    </div>
  );
}