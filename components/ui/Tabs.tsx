"use client";

import { useState } from "react";
import { cn } from "@/lib/utils/cn";

export interface TabItem {
  value: string;
  label: string;
  icon?: React.ReactNode;
}

export interface TabsProps {
  items: TabItem[];
  value?: string;
  defaultValue?: string;
  onChange?: (value: string) => void;
  variant?: "underline" | "pill";
  className?: string;
  children?:
    | React.ReactNode
    | ((activeValue: string) => React.ReactNode);
}

export function Tabs({
  items,
  value,
  defaultValue,
  onChange,
  variant = "underline",
  className,
  children,
}: TabsProps) {
  const isControlled = value !== undefined;
  const [internalValue, setInternalValue] = useState(defaultValue ?? items[0]?.value ?? "");

  const activeValue = isControlled ? value : internalValue;

  const handleSelect = (tabValue: string) => {
    if (!isControlled) setInternalValue(tabValue);
    onChange?.(tabValue);
  };

  return (
    <div className={cn("flex flex-col gap-4", className)}>
      <div
        role="tablist"
        aria-label="Tabs"
        className={cn(
          "flex",
          variant === "underline"
            ? "gap-1 border-b border-border"
            : "flex-wrap gap-2",
        )}
      >
        {items.map((item) => {
          const active = item.value === activeValue;
          return (
            <button
              key={item.value}
              role="tab"
              id={`tab-${item.value}`}
              aria-selected={active}
              aria-controls={`panel-${item.value}`}
              type="button"
              onClick={() => handleSelect(item.value)}
              className={cn(
                "inline-flex min-h-11 cursor-pointer items-center gap-2 px-4 text-sm font-medium transition-colors",
                variant === "underline" &&
                  (active
                    ? "border-b-2 border-primary text-foreground"
                    : "border-b-2 border-transparent text-muted-foreground hover:text-foreground"),
                variant === "pill" &&
                  (active
                    ? "rounded-lg bg-primary text-primary-foreground"
                    : "rounded-lg text-muted-foreground hover:bg-muted hover:text-foreground"),
              )}
            >
              {item.icon}
              {item.label}
            </button>
          );
        })}
      </div>
      <div
        role="tabpanel"
        id={`panel-${activeValue}`}
        aria-labelledby={`tab-${activeValue}`}
      >
        {typeof children === "function" ? children(activeValue) : children}
      </div>
    </div>
  );
}