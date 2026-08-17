"use client";

import { useState } from "react";
import Image from "next/image";
import { cn } from "@/lib/utils/cn";

export interface ProductImageGalleryProps {
  images: string[];
  name: string;
  className?: string;
}

export function ProductImageGallery({
  images,
  name,
  className,
}: ProductImageGalleryProps) {
  const [active, setActive] = useState(0);

  if (images.length === 0) return null;

  const current = images[Math.min(active, images.length - 1)];

  return (
    <div className={cn("flex flex-col gap-3 md:flex-row md:gap-4", className)}>
      <div className="relative aspect-[3/4] flex-1 overflow-hidden rounded-xl bg-muted">
        <Image
          src={current}
          alt={name}
          fill
          priority={active === 0}
          sizes="(max-width: 768px) 100vw, 50vw"
          className="object-cover"
        />
      </div>
      {images.length > 1 && (
        <div className="flex gap-2 overflow-x-auto pb-1 md:flex-col md:overflow-visible md:pb-0">
          {images.map((img, i) => (
            <button
              key={`${img}-${i}`}
              type="button"
              onClick={() => setActive(i)}
              aria-label={`View image ${i + 1} of ${name}`}
              aria-pressed={active === i}
              className={cn(
                "relative aspect-square w-20 shrink-0 cursor-pointer overflow-hidden rounded-lg border-2 bg-muted transition-colors md:w-24",
                active === i
                  ? "border-accent"
                  : "border-transparent hover:border-border",
              )}
            >
              <Image
                src={img}
                alt=""
                fill
                sizes="96px"
                className="object-cover"
              />
            </button>
          ))}
        </div>
      )}
    </div>
  );
}