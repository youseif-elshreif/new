"use client";

import { useState } from "react";
import Link from "next/link";
import {
  FaBars,
  FaHeart,
  FaSearch,
  FaShoppingBag,
} from "react-icons/fa";
import { MobileNav, type HeaderLink } from "@/components/layout/MobileNav";
import { useCart } from "@/context/CartContext";
import { useWishlist } from "@/context/WishlistContext";
import { CATEGORY, CATEGORY_LABELS } from "@/constants/categories";
import { ROUTES } from "@/constants/routes";
import { cn } from "@/lib/utils/cn";

export interface HeaderProps {
  navLinks?: HeaderLink[];
  onCartClick?: () => void;
  className?: string;
}

const defaultNavLinks: HeaderLink[] = [
  { label: "Home", href: ROUTES.HOME },
  {
    label: CATEGORY_LABELS[CATEGORY.PERFUMES],
    href: ROUTES.CATEGORY(CATEGORY.PERFUMES),
  },
  {
    label: CATEGORY_LABELS[CATEGORY.CLOTHING],
    href: ROUTES.CATEGORY(CATEGORY.CLOTHING),
  },
  { label: "All Products", href: ROUTES.PRODUCTS },
  { label: "Contact", href: ROUTES.CONTACT },
];

export function Header({
  navLinks = defaultNavLinks,
  onCartClick,
  className,
}: HeaderProps) {
  const [menuOpen, setMenuOpen] = useState(false);
  const { totalCount: cartCount } = useCart();
  const { totalCount: wishlistCount } = useWishlist();

  return (
    <>
      <header
        className={cn(
          "sticky top-0 z-40 border-b border-border bg-surface/95 backdrop-blur",
          className,
        )}
      >
        <div className="mx-auto flex h-16 max-w-7xl items-center justify-between gap-4 px-4 sm:px-6">
          <Link
            href={ROUTES.HOME}
            className="flex flex-col leading-none"
            aria-label="Pilot Store — Home"
          >
            <span className="text-xl font-extrabold tracking-tight text-foreground">
              PILOT
            </span>
            <span className="text-[10px] font-medium text-muted-foreground">
              Perfumes • Clothing
            </span>
          </Link>

          <nav className="hidden items-center gap-1 lg:flex" aria-label="Main navigation">
            {navLinks.map((link) => (
              <Link
                key={link.href}
                href={link.href}
                className="rounded-lg px-3.5 py-2 text-sm font-medium text-muted-foreground transition-colors hover:bg-muted hover:text-foreground"
              >
                {link.label}
              </Link>
            ))}
          </nav>

          <div className="flex items-center gap-1">
            <Link
              href={ROUTES.PRODUCTS}
              aria-label="Search"
              className="flex size-11 cursor-pointer items-center justify-center rounded-full text-foreground transition-colors hover:bg-muted"
            >
              <FaSearch aria-hidden="true" className="size-5" />
            </Link>
            <Link
              href={ROUTES.FAVORITES}
              aria-label={`Wishlist (${wishlistCount} items)`}
              className="relative flex size-11 cursor-pointer items-center justify-center rounded-full text-foreground transition-colors hover:bg-muted"
            >
              <FaHeart aria-hidden="true" className="size-5" />
              {wishlistCount > 0 && (
                <span className="absolute -end-0.5 -top-0.5 flex min-w-5 items-center justify-center rounded-full bg-accent px-1 text-[10px] font-bold text-accent-foreground">
                  {wishlistCount}
                </span>
              )}
            </Link>
            {onCartClick ? (
              <button
                type="button"
                onClick={onCartClick}
                aria-label={`Cart (${cartCount} items)`}
                className="relative flex size-11 cursor-pointer items-center justify-center rounded-full text-foreground transition-colors hover:bg-muted"
              >
                <FaShoppingBag aria-hidden="true" className="size-5" />
                {cartCount > 0 && (
                  <span className="absolute -end-0.5 -top-0.5 flex min-w-5 items-center justify-center rounded-full bg-primary px-1 text-[10px] font-bold text-primary-foreground">
                    {cartCount}
                  </span>
                )}
              </button>
            ) : (
              <Link
                href={ROUTES.CART}
                aria-label={`Cart (${cartCount} items)`}
                className="relative flex size-11 cursor-pointer items-center justify-center rounded-full text-foreground transition-colors hover:bg-muted"
              >
                <FaShoppingBag aria-hidden="true" className="size-5" />
                {cartCount > 0 && (
                  <span className="absolute -end-0.5 -top-0.5 flex min-w-5 items-center justify-center rounded-full bg-primary px-1 text-[10px] font-bold text-primary-foreground">
                    {cartCount}
                  </span>
                )}
              </Link>
            )}
            <button
              type="button"
              onClick={() => setMenuOpen(true)}
              aria-label="Open menu"
              className="flex size-11 cursor-pointer items-center justify-center rounded-full text-foreground transition-colors hover:bg-muted lg:hidden"
            >
              <FaBars aria-hidden="true" className="size-5" />
            </button>
          </div>
        </div>
      </header>

      <MobileNav
        open={menuOpen}
        onClose={() => setMenuOpen(false)}
        navLinks={navLinks}
      />
    </>
  );
}