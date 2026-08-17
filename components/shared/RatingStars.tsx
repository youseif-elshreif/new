"use client";

import { FaStar, FaStarHalfAlt, FaRegStar } from "react-icons/fa";
import { cn } from "@/lib/utils/cn";

export interface RatingStarsProps {
  value: number;
  onChange?: (value: number) => void;
  readonly?: boolean;
  size?: "sm" | "md" | "lg";
  showValue?: boolean;
  className?: string;
}

const sizeClasses = {
  sm: "text-sm",
  md: "text-base",
  lg: "text-xl",
} as const;

function StarIcon({
  index,
  value,
  className,
}: {
  index: number;
  value: number;
  className?: string;
}) {
  if (value >= index + 1) return <FaStar aria-hidden="true" className={className} />;
  if (value >= index + 0.5) return <FaStarHalfAlt aria-hidden="true" className={className} />;
  return <FaRegStar aria-hidden="true" className={className} />;
}

export function RatingStars({
  value,
  onChange,
  readonly = !onChange,
  size = "md",
  showValue = false,
  className,
}: RatingStarsProps) {
  return (
    <div
      className={cn("flex items-center gap-1", className)}
      role={onChange ? "radiogroup" : undefined}
      aria-label={showValue ? `Rating ${value} out of 5` : undefined}
    >
      <div className={cn("flex text-warning", sizeClasses[size])}>
        {Array.from({ length: 5 }, (_, i) =>
          onChange && !readonly ? (
            <button
              key={i}
              type="button"
              role="radio"
              aria-checked={Math.round(value) === i + 1}
              aria-label={`Rate ${i + 1} out of 5`}
              onClick={() => onChange(i + 1)}
              className="cursor-pointer p-0.5 transition-transform hover:scale-110"
            >
              <StarIcon index={i} value={value} />
            </button>
          ) : (
            <StarIcon key={i} index={i} value={value} />
          ),
        )}
      </div>
      {showValue && (
        <span className="text-sm font-medium text-muted-foreground">
          {value.toFixed(1)}
        </span>
      )}
    </div>
  );
}