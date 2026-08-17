"use client";

import { forwardRef, useId } from "react";
import { FaChevronDown } from "react-icons/fa";
import { cn } from "@/lib/utils/cn";

export interface SelectProps
  extends React.SelectHTMLAttributes<HTMLSelectElement> {
  label?: string;
  error?: string;
  hint?: string;
  placeholder?: string;
  children: React.ReactNode;
}

export const Select = forwardRef<HTMLSelectElement, SelectProps>(
  (
    { label, error, hint, placeholder, children, className, id, ...props },
    ref,
  ) => {
    const autoId = useId();
    const selectId = id ?? autoId;
    const describedBy = [
      error ? `${selectId}-error` : null,
      hint && !error ? `${selectId}-hint` : null,
    ]
      .filter(Boolean)
      .join(" ") || undefined;

    return (
      <div className="flex flex-col gap-1.5">
        {label && (
          <label htmlFor={selectId} className="text-sm font-medium text-foreground">
            {label}
          </label>
        )}
        <div className="relative">
          <select
            ref={ref}
            id={selectId}
            aria-invalid={error ? true : undefined}
            aria-describedby={describedBy}
            className={cn(
              "h-11 w-full cursor-pointer appearance-none rounded-lg border bg-surface pe-9 ps-3.5 text-sm text-foreground transition-colors focus:outline-none",
              props.value === "" && "text-muted-foreground",
              error
                ? "border-error focus:ring-2 focus:ring-error/40"
                : "border-border focus:ring-2 focus:ring-accent/40",
              "disabled:cursor-not-allowed disabled:opacity-60",
              className,
            )}
            {...props}
          >
            {placeholder && <option value="">{placeholder}</option>}
            {children}
          </select>
          <FaChevronDown
            aria-hidden="true"
            className="pointer-events-none absolute top-1/2 -translate-y-1/2 end-3.5 text-sm text-muted-foreground"
          />
        </div>
        {error && (
          <p id={`${selectId}-error`} role="alert" className="text-sm text-error">
            {error}
          </p>
        )}
        {!error && hint && (
          <p id={`${selectId}-hint`} className="text-sm text-muted-foreground">
            {hint}
          </p>
        )}
      </div>
    );
  },
);

Select.displayName = "Select";