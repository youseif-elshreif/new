"use client";

import Image from "next/image";
import { CartSummary } from "@/components/cart/CartSummary";
import { formatPrice } from "@/lib/utils/formatPrice";
import { FREE_SHIPPING_THRESHOLD } from "@/data/mock";
import type { CartItem } from "@/types/cart";

export interface OrderSummaryProps {
  items: CartItem[];
  subtotal: number;
}

export function OrderSummary({ items, subtotal }: OrderSummaryProps) {
  return (
    <div className="flex flex-col gap-4 rounded-xl border border-border bg-surface p-5">
      <h2 className="text-base font-semibold text-foreground">
        Order Summary ({items.length})
      </h2>

      <ul className="flex flex-col">
        {items.map((item) => {
          const variant = [item.selectedSize, item.selectedColor]
            .filter(Boolean)
            .join(" • ");
          return (
            <li
              key={`${item.productId}-${item.selectedSize ?? ""}-${item.selectedColor ?? ""}`}
              className="flex items-center gap-3 border-b border-border py-3 last:border-b-0"
            >
              <div className="relative size-14 shrink-0 overflow-hidden rounded-lg bg-muted">
                <Image
                  src={item.image}
                  alt={item.name}
                  fill
                  sizes="56px"
                  className="object-cover"
                />
              </div>
              <div className="min-w-0 flex-1">
                <p className="truncate text-sm font-medium text-foreground">
                  {item.name}
                </p>
                <p className="text-xs text-muted-foreground">
                  {variant ? (
                    variant
                  ) : (
                    <>
                      {item.quantity} × {formatPrice(item.price)}
                    </>
                  )}
                </p>
              </div>
              <div className="flex flex-col items-end gap-0.5">
                <p className="text-sm font-semibold text-foreground">
                  {formatPrice(item.price * item.quantity)}
                </p>
                <p className="text-xs text-muted-foreground">×{item.quantity}</p>
              </div>
            </li>
          );
        })}
      </ul>

      <CartSummary
        subtotal={subtotal}
        shippingFee={0}
        freeShippingThreshold={FREE_SHIPPING_THRESHOLD}
        shippingAtCheckout
      />
    </div>
  );
}