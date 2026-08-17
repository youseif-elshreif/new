"use client";

import Image from "next/image";
import Link from "next/link";
import { FaArrowRight } from "react-icons/fa";

export interface CategoryCardProps {
  name: string;
  description?: string;
  image: string;
  href: string;
  productCount?: number;
}

export function CategoryCard({
  name,
  description,
  image,
  href,
  productCount,
}: CategoryCardProps) {
  return (
    <Link
      href={href}
      className="group relative block aspect-[4/5] overflow-hidden rounded-xl bg-muted focus-visible:outline-2 focus-visible:outline-accent"
    >
      <Image
        src={image}
        alt={name}
        fill
        sizes="(max-width: 640px) 100vw, (max-width: 1024px) 50vw, 33vw"
        className="object-cover transition-transform duration-500 group-hover:scale-105"
      />
      <div className="absolute inset-0 bg-gradient-to-t from-foreground/70 via-foreground/10 to-transparent" />
      <div className="absolute inset-x-0 bottom-0 flex items-end justify-between gap-3 p-5">
        <div>
          <h3 className="text-xl font-bold text-white">{name}</h3>
          {description && (
            <p className="mt-1 text-sm text-white/80 line-clamp-2">
              {description}
            </p>
          )}
          {productCount !== undefined && (
            <p className="mt-1 text-xs text-white/70">{productCount} products</p>
          )}
        </div>
        <span className="flex size-11 shrink-0 items-center justify-center rounded-full bg-surface/20 text-white backdrop-blur transition-all duration-300 group-hover:bg-surface group-hover:text-foreground">
          <FaArrowRight aria-hidden="true" className="size-4" />
        </span>
      </div>
    </Link>
  );
}