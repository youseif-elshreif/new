"use client";

import { useEffect, useState } from "react";
import Image from "next/image";
import Link from "next/link";
import { FaChevronLeft, FaChevronRight } from "react-icons/fa";
import { Button } from "@/components/ui/Button";
import { Skeleton } from "@/components/ui/Skeleton";
import { useHeroSlides } from "@/hooks/useHeroSlides";
import type { HeroSlide } from "@/types/heroSlide";
import { cn } from "@/lib/utils/cn";

export interface HeroSliderProps {
  slides?: HeroSlide[];
  autoRotateInterval?: number;
  className?: string;
}

const FALLBACK_SLIDE: HeroSlide = {
  id: "fallback",
  title: "Premium Perfumes & Clothing",
  subtitle: "A curated selection of niche fragrances and everyday essentials.",
  imageUrl: "/placeholders/hero-1.svg",
  ctaLabel: "Shop Now",
  ctaHref: "/products",
  isActive: true,
  sortOrder: 0,
};

export function HeroSlider({
  slides: slidesProp,
  autoRotateInterval = 5000,
  className,
}: HeroSliderProps) {
  const { slides: fetched, isLoading } = useHeroSlides();
  const slides = slidesProp ?? (isLoading ? [] : fetched);

  const [index, setIndex] = useState(0);

  const activeSlides = slides.filter((s) => s.isActive);
  const visibleSlides = activeSlides.length > 0 ? activeSlides : [FALLBACK_SLIDE];

  useEffect(() => {
    if (visibleSlides.length <= 1) return;
    const timer = window.setInterval(() => {
      setIndex((prev) => (prev + 1) % visibleSlides.length);
    }, autoRotateInterval);
    return () => window.clearInterval(timer);
  }, [visibleSlides.length, autoRotateInterval]);

  if (slidesProp === undefined && isLoading) {
    return (
      <div
        aria-busy="true"
        aria-label="Loading hero slider"
        className={cn("h-[420px] md:h-[520px]", className)}
      >
        <Skeleton className="h-full w-full rounded-none" />
      </div>
    );
  }

  const safeIndex = Math.min(index, visibleSlides.length - 1);
  const current = visibleSlides[safeIndex];

  const goTo = (next: number) => {
    setIndex((next + visibleSlides.length) % visibleSlides.length);
  };

  return (
    <section
      aria-label="Hero slider"
      className={cn(
        "relative h-[420px] overflow-hidden bg-muted md:h-[520px]",
        className,
      )}
    >
      {visibleSlides.map((slide, i) => (
        <div
          key={slide.id}
          aria-hidden={i !== safeIndex}
          className={cn(
            "absolute inset-0 transition-opacity duration-700",
            i === safeIndex ? "opacity-100" : "opacity-0",
          )}
        >
          <Image
            src={slide.imageUrl}
            alt={slide.title}
            fill
            priority={i === 0}
            sizes="100vw"
            className="object-cover"
          />
          <div className="absolute inset-0 bg-gradient-to-r from-foreground/60 via-foreground/20 to-transparent" />
        </div>
      ))}

      <div className="relative z-10 flex h-full items-center">
        <div className="mx-auto w-full max-w-7xl px-4 sm:px-6">
          <div
            key={current.id}
            className="max-w-lg animate-[slide-up-in_.5s_ease-out]"
          >
            <h1 className="text-3xl font-bold leading-tight text-white sm:text-4xl md:text-5xl">
              {current.title}
            </h1>
            {current.subtitle && (
              <p className="mt-3 text-sm text-white/85 sm:text-base">
                {current.subtitle}
              </p>
            )}
            <div className="mt-6">
              <Link href={current.ctaHref}>
                <Button size="lg" className="shadow-soft">
                  {current.ctaLabel}
                </Button>
              </Link>
            </div>
          </div>
        </div>
      </div>

      {visibleSlides.length > 1 && (
        <>
          <button
            type="button"
            onClick={() => goTo(safeIndex + 1)}
            aria-label="Next slide"
            className="absolute end-3 top-1/2 z-20 flex size-11 -translate-y-1/2 cursor-pointer items-center justify-center rounded-full bg-surface/20 text-white backdrop-blur transition-colors hover:bg-surface hover:text-foreground"
          >
            <FaChevronRight aria-hidden="true" />
          </button>
          <button
            type="button"
            onClick={() => goTo(safeIndex - 1)}
            aria-label="Previous slide"
            className="absolute start-3 top-1/2 z-20 flex size-11 -translate-y-1/2 cursor-pointer items-center justify-center rounded-full bg-surface/20 text-white backdrop-blur transition-colors hover:bg-surface hover:text-foreground"
          >
            <FaChevronLeft aria-hidden="true" />
          </button>
          <div className="absolute bottom-5 left-1/2 z-20 flex -translate-x-1/2 items-center gap-2">
            {visibleSlides.map((slide, i) => (
              <button
                key={slide.id}
                type="button"
                onClick={() => setIndex(i)}
                aria-label={`Go to slide ${i + 1}`}
                aria-current={i === safeIndex}
                className={cn(
                  "h-2.5 cursor-pointer rounded-full transition-all",
                  i === safeIndex
                    ? "w-6 bg-surface"
                    : "w-2.5 bg-surface/50 hover:bg-surface/80",
                )}
              />
            ))}
          </div>
        </>
      )}
    </section>
  );
}