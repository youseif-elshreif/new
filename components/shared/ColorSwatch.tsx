"use client";

import { FaCheck } from "react-icons/fa";
import { cn } from "@/lib/utils/cn";

export interface ColorSwatchProps {
  name: string;
  hex: string;
  selected?: boolean;
  onSelect?: (name: string) => void;
  className?: string;
}

function isLightColor(hex: string): boolean {
  const clean = hex.replace("#", "");
  const full =
    clean.length === 3
      ? clean
          .split("")
          .map((c) => c + c)
          .join("")
      : clean;
  const r = parseInt(full.slice(0, 2), 16);
  const g = parseInt(full.slice(2, 4), 16);
  const b = parseInt(full.slice(4, 6), 16);
  const luminance = 0.299 * r + 0.587 * g + 0.114 * b;
  return luminance > 160;
}

export function ColorSwatch({
  name,
  hex,
  selected = false,
  onSelect,
  className,
}: ColorSwatchProps) {
  const light = isLightColor(hex);
  const Comp = onSelect ? "button" : "span";

  return (
    <Comp
      type={Comp === "button" ? "button" : undefined}
      onClick={onSelect ? () => onSelect(name) : undefined}
      aria-label={onSelect ? `Select color ${name}` : undefined}
      aria-pressed={onSelect ? selected : undefined}
      title={name}
      style={{ backgroundColor: hex, color: light ? "#171717" : "#ffffff" }}
      className={cn(
        "flex size-9 items-center justify-center rounded-full border border-border transition-transform",
        onSelect && "cursor-pointer hover:scale-110",
        selected && "ring-2 ring-accent ring-offset-2",
        className,
      )}
    >
      {selected && <FaCheck aria-hidden="true" className="size-3.5" />}
    </Comp>
  );
}