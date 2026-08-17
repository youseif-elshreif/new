"use client";

import { FaSignOutAlt, FaUserCircle } from "react-icons/fa";
import { cn } from "@/lib/utils/cn";

export interface AdminTopBarProps {
  title: string;
  subtitle?: string;
  adminName?: string;
  onLogout?: () => void;
  className?: string;
}

export function AdminTopBar({
  title,
  subtitle,
  adminName = "Admin",
  onLogout,
  className,
}: AdminTopBarProps) {
  return (
    <div
      className={cn(
        "flex items-center justify-between gap-4 border-b border-border bg-surface px-4 py-3 sm:px-6",
        className,
      )}
    >
      <div>
        <h1 className="text-lg font-bold text-foreground">{title}</h1>
        {subtitle && (
          <p className="text-sm text-muted-foreground">{subtitle}</p>
        )}
      </div>
      <div className="flex items-center gap-2">
        <span className="hidden items-center gap-2 text-sm font-medium text-foreground sm:flex">
          <FaUserCircle aria-hidden="true" className="size-5 text-accent" />
          {adminName}
        </span>
        {onLogout && (
          <button
            type="button"
            onClick={onLogout}
            aria-label="Log out"
            className="flex size-11 cursor-pointer items-center justify-center rounded-full text-muted-foreground transition-colors hover:bg-error/10 hover:text-error"
          >
            <FaSignOutAlt aria-hidden="true" className="size-4.5" />
          </button>
        )}
      </div>
    </div>
  );
}