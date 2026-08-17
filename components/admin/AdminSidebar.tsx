"use client";

import Link from "next/link";
import {
  FaBullhorn,
  FaChartBar,
  FaImages,
  FaBoxOpen,
  FaListAlt,
} from "react-icons/fa";
import { ROUTES } from "@/constants/routes";
import { cn } from "@/lib/utils/cn";

export interface AdminNavItem {
  label: string;
  href: string;
  icon: React.ReactNode;
}

const defaultNavItems: AdminNavItem[] = [
  { label: "Dashboard", href: ROUTES.ADMIN, icon: <FaChartBar aria-hidden="true" /> },
  { label: "Products", href: ROUTES.ADMIN_PRODUCTS, icon: <FaBoxOpen aria-hidden="true" /> },
  { label: "Orders", href: ROUTES.ADMIN_ORDERS, icon: <FaListAlt aria-hidden="true" /> },
  { label: "Announcement Bar", href: ROUTES.ADMIN_ANNOUNCEMENT_BAR, icon: <FaBullhorn aria-hidden="true" /> },
  { label: "Hero Slides", href: ROUTES.ADMIN_HERO_SLIDES, icon: <FaImages aria-hidden="true" /> },
];

export interface AdminSidebarProps {
  active: string;
  navItems?: AdminNavItem[];
  className?: string;
}

export function AdminSidebar({
  active,
  navItems = defaultNavItems,
  className,
}: AdminSidebarProps) {
  return (
    <nav
      aria-label="Admin navigation"
      className={cn(
        "flex gap-1 overflow-x-auto border-b border-border bg-surface p-2 lg:flex-col lg:overflow-visible lg:border-b-0 lg:border-e",
        className,
      )}
    >
      {navItems.map((item) => {
        const isActive = item.href === active;
        return (
          <Link
            key={item.href}
            href={item.href}
            aria-current={isActive ? "page" : undefined}
            className={cn(
              "flex min-h-11 shrink-0 items-center gap-3 rounded-lg px-4 text-sm font-medium transition-colors",
              isActive
                ? "bg-secondary text-foreground"
                : "text-muted-foreground hover:bg-muted hover:text-foreground",
            )}
          >
            <span className={cn("text-base", isActive && "text-accent")}>
              {item.icon}
            </span>
            <span className="whitespace-nowrap">{item.label}</span>
          </Link>
        );
      })}
    </nav>
  );
}