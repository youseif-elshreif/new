"use client";

import { useEffect } from "react";
import Link from "next/link";
import { FaHeart, FaShoppingBag, FaTimes } from "react-icons/fa";
import { ROUTES } from "@/constants/routes";
import { cn } from "@/lib/utils/cn";

export interface HeaderLink {
  label: string;
  href: string;
}

export interface MobileNavProps {
  open: boolean;
  onClose: () => void;
  navLinks: HeaderLink[];
}

export function MobileNav({ open, onClose, navLinks }: MobileNavProps) {
  useEffect(() => {
    if (!open) return;
    const previousOverflow = document.body.style.overflow;
    document.body.style.overflow = "hidden";
    const handleKeyDown = (event: KeyboardEvent) => {
      if (event.key === "Escape") onClose();
    };
    document.addEventListener("keydown", handleKeyDown);
    return () => {
      document.body.style.overflow = previousOverflow;
      document.removeEventListener("keydown", handleKeyDown);
    };
  }, [open, onClose]);

  return (
    <div
      className={cn("fixed inset-0 z-[70] lg:hidden", !open && "pointer-events-none")}
      aria-hidden={!open}
    >
      <div
        className={cn(
          "absolute inset-0 bg-foreground/50 backdrop-blur-[2px] transition-opacity duration-300",
          open ? "opacity-100" : "opacity-0",
        )}
        onClick={onClose}
      />
      <div
        role="dialog"
        aria-modal="true"
aria-label="Mobile menu"
        className={cn(
          "absolute inset-y-0 right-0 flex w-80 max-w-[85%] flex-col bg-surface shadow-popover transition-transform duration-300",
          open ? "translate-x-0" : "translate-x-full",
        )}
      >
        <div className="flex items-center justify-between border-b border-border px-5 py-4">
          <span className="text-lg font-extrabold">PILOT</span>
          <button
            type="button"
            onClick={onClose}
            aria-label="Close menu"
            className="flex size-11 cursor-pointer items-center justify-center rounded-full text-muted-foreground transition-colors hover:bg-muted hover:text-foreground"
          >
            <FaTimes aria-hidden="true" className="size-5" />
          </button>
        </div>

        <nav className="flex flex-1 flex-col gap-1 p-4" aria-label="Mobile menu links">
          {navLinks.map((link) => (
            <Link
              key={link.href}
              href={link.href}
              onClick={onClose}
              className="rounded-lg px-4 py-3.5 text-base font-medium text-foreground transition-colors hover:bg-muted"
            >
              {link.label}
            </Link>
          ))}
        </nav>

        <div className="border-t border-border p-4">
          <div className="grid grid-cols-2 gap-3">
            <Link
              href={ROUTES.FAVORITES}
              onClick={onClose}
              className="flex h-11 items-center justify-center gap-2 rounded-lg border border-border text-sm font-medium transition-colors hover:bg-muted"
            >
              <FaHeart aria-hidden="true" />
              Wishlist
            </Link>
            <Link
              href={ROUTES.CART}
              onClick={onClose}
              className="flex h-11 items-center justify-center gap-2 rounded-lg border border-border text-sm font-medium transition-colors hover:bg-muted"
            >
              <FaShoppingBag aria-hidden="true" />
              Cart
            </Link>
          </div>
        </div>
      </div>
    </div>
  );
}