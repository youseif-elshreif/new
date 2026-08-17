"use client";

import { FaTruck } from "react-icons/fa";
import { Button } from "@/components/ui/Button";
import { formatPrice } from "@/lib/utils/formatPrice";
import { cn } from "@/lib/utils/cn";

export interface CartSummaryProps {
  subtotal: number;
  shippingFee: number;
  freeShippingThreshold: number;
  shippingAtCheckout?: boolean;
  onCheckout?: () => void;
  checkoutLabel?: string;
  isLoading?: boolean;
  className?: string;
}

export function CartSummary({
  subtotal,
  shippingFee,
  freeShippingThreshold,
  shippingAtCheckout = false,
  onCheckout,
  checkoutLabel = "Checkout",
  isLoading = false,
  className,
}: CartSummaryProps) {
  const freeShipping = subtotal >= freeShippingThreshold;
  const shipping = freeShipping ? 0 : shippingFee;
  const remaining = Math.max(0, freeShippingThreshold - subtotal);
  const progressPercent = Math.min(100, (subtotal / freeShippingThreshold) * 100);
  const total = shippingAtCheckout ? subtotal : subtotal + shipping;

  return (
    <div className={cn("flex flex-col gap-4", className)}>
      {!shippingAtCheckout && remaining > 0 && (
        <div className="rounded-lg bg-secondary px-3.5 py-3">
          <p className="flex items-center gap-2 text-sm font-medium text-secondary-foreground">
<FaTruck aria-hidden="true" className="text-accent" />
            Add {formatPrice(remaining)} more for free shipping
          </p>
          <div
            role="progressbar"
            aria-label="Progress toward free shipping"
            aria-valuenow={Math.round(progressPercent)}
            aria-valuemin={0}
            aria-valuemax={100}
            className="mt-2 h-1.5 w-full overflow-hidden rounded-full bg-secondary-foreground/10"
          >
            <div
              className="h-full rounded-full bg-accent transition-all duration-300"
              style={{ width: `${progressPercent}%` }}
            />
          </div>
        </div>
      )}

      <dl aria-live="polite" className="flex flex-col gap-2 text-sm">
        <div className="flex items-center justify-between">
          <dt className="text-muted-foreground">Subtotal</dt>
          <dd className="font-medium">{formatPrice(subtotal)}</dd>
        </div>
        <div className="flex items-center justify-between">
          <dt className="text-muted-foreground">Shipping</dt>
          <dd className="font-medium">
            {shippingAtCheckout
              ? "Calculated at checkout"
              : freeShipping
                ? "Free"
                : formatPrice(shipping)}
          </dd>
        </div>
        <div className="flex items-center justify-between border-t border-border pt-2 text-base">
          <dt className="font-bold">Total</dt>
          <dd className="font-bold">{formatPrice(total)}</dd>
        </div>
      </dl>

      {onCheckout && (
        <Button fullWidth size="lg" onClick={onCheckout} isLoading={isLoading}>
          {checkoutLabel}
        </Button>
      )}

      <p className="text-center text-xs text-muted-foreground">
        Cash on Delivery — no credit card needed
      </p>
    </div>
  );
}