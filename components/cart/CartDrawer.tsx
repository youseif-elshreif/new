"use client";

import { useEffect } from "react";
import { FaShoppingBag, FaTimes } from "react-icons/fa";
import { CartItemRow } from "@/components/cart/CartItemRow";
import { CartSummary } from "@/components/cart/CartSummary";
import { EmptyState } from "@/components/ui/EmptyState";
import { Button } from "@/components/ui/Button";
import { Skeleton } from "@/components/ui/Skeleton";
import { useCart } from "@/context/CartContext";
import {
  FREE_SHIPPING_THRESHOLD,
  SHIPPING_FEE,
} from "@/data/mock";
import { cn } from "@/lib/utils/cn";

export interface CartDrawerProps {
  open: boolean;
  onClose: () => void;
  onCheckout?: () => void;
}

export function CartDrawer({ open, onClose, onCheckout }: CartDrawerProps) {
  const { items, isLoaded, totalCount, subtotal, updateQuantity, removeItem } =
    useCart();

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
      className={cn("fixed inset-0 z-[70]", !open && "pointer-events-none")}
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
        aria-labelledby="cart-drawer-title"
        className={cn(
          "absolute bottom-0 inset-x-0 flex max-h-[92dvh] flex-col rounded-t-xl bg-surface shadow-popover transition-transform duration-300 sm:inset-x-auto sm:inset-y-0 sm:right-0 sm:max-h-none sm:h-full sm:w-[400px] sm:max-w-full sm:rounded-none",
          open
            ? "translate-y-0 sm:translate-x-0"
            : "translate-y-full sm:translate-y-0 sm:translate-x-full",
        )}
      >
        <div className="flex items-center justify-between border-b border-border px-5 py-4">
          <h2 id="cart-drawer-title" className="flex items-center gap-2 text-lg font-semibold">
<FaShoppingBag aria-hidden="true" className="text-accent" />
            Shopping Cart
            {totalCount > 0 && (
              <span className="text-sm font-normal text-muted-foreground">
                ({totalCount})
              </span>
            )}
          </h2>
          <button
            type="button"
            onClick={onClose}
            aria-label="Close cart"
            className="flex size-11 cursor-pointer items-center justify-center rounded-full text-muted-foreground transition-colors hover:bg-muted hover:text-foreground"
          >
            <FaTimes aria-hidden="true" className="size-5" />
          </button>
        </div>

        <div className="scrollbar-thin flex-1 overflow-y-auto px-5">
          {!isLoaded ? (
            <div className="flex flex-col gap-4 py-4" aria-busy="true">
              <Skeleton className="h-24 w-full" />
              <Skeleton className="h-24 w-full" />
              <Skeleton className="h-24 w-full" />
            </div>
          ) : items.length === 0 ? (
            <EmptyState
              icon={<FaShoppingBag aria-hidden="true" className="size-7" />}
              title="Your cart is empty"
              description="You haven't added any products yet."
              action={
                <Button variant="outline" onClick={onClose}>
                  Continue shopping
                </Button>
              }
            />
          ) : (
            <ul className="flex flex-col">
              {items.map((item) => (
                <CartItemRow
                  key={`${item.productId}-${item.selectedSize ?? ""}-${item.selectedColor ?? ""}`}
                  item={item}
                  onUpdateQuantity={(quantity) =>
                    updateQuantity(
                      item.productId,
                      item.selectedSize,
                      item.selectedColor,
                      quantity,
                    )
                  }
                  onRemove={() =>
                    removeItem(item.productId, item.selectedSize, item.selectedColor)
                  }
                />
              ))}
            </ul>
          )}
        </div>

        {isLoaded && items.length > 0 && (
          <div className="border-t border-border p-5">
            <CartSummary
              subtotal={subtotal}
              shippingFee={SHIPPING_FEE}
              freeShippingThreshold={FREE_SHIPPING_THRESHOLD}
              onCheckout={onCheckout}
            />
          </div>
        )}
      </div>
    </div>
  );
}