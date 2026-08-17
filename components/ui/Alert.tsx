"use client";

import { FaCheckCircle, FaExclamationCircle, FaExclamationTriangle, FaInfoCircle } from "react-icons/fa";
import { cn } from "@/lib/utils/cn";

export type AlertVariant = "success" | "error" | "warning" | "info";

export interface AlertProps {
  variant?: AlertVariant;
  title?: string;
  children?: React.ReactNode;
  action?: React.ReactNode;
  className?: string;
}

const config: Record<
  AlertVariant,
  { icon: React.ReactNode; classes: string; role: "alert" | "status" }
> = {
  success: {
    icon: <FaCheckCircle aria-hidden="true" />,
    classes: "border-success/30 bg-success/10 text-success",
    role: "status",
  },
  error: {
    icon: <FaExclamationCircle aria-hidden="true" />,
    classes: "border-error/30 bg-error/10 text-error",
    role: "alert",
  },
  warning: {
    icon: <FaExclamationTriangle aria-hidden="true" />,
    classes: "border-warning/40 bg-warning/15 text-foreground",
    role: "alert",
  },
  info: {
    icon: <FaInfoCircle aria-hidden="true" />,
    classes: "border-info/30 bg-info/10 text-info",
    role: "status",
  },
};

export function Alert({
  variant = "info",
  title,
  children,
  action,
  className,
}: AlertProps) {
  const { icon, classes, role } = config[variant];
  return (
    <div
      role={role}
      aria-live={role === "alert" ? "assertive" : "polite"}
      className={cn(
        "flex items-start gap-3 rounded-lg border px-4 py-3 text-sm",
        classes,
        className,
      )}
    >
      <span className="mt-0.5 shrink-0 text-base">{icon}</span>
      <div className="flex min-w-0 flex-1 flex-col gap-1">
        {title && <p className="font-semibold">{title}</p>}
        {children && <div className="text-inherit/90">{children}</div>}
      </div>
      {action && <div className="shrink-0">{action}</div>}
    </div>
  );
}