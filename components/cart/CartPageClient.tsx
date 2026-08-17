"use client";

import Link from "next/link";
import { useRouter } from "next/navigation";
import { FaShoppingBag } from "react-icons/fa";
import { CartItemRow } from "@/components/cart/CartItemRow";
import { CartSummary } from "@/components/cart/CartSummary";
import { EmptyState } from "@/components/ui/EmptyState";
import { Button } from "@/components/ui/Button";
import { Skeleton } from "@/components/ui/Skeleton";
import { useCart } from "@/context/CartContext";
import { useToast } from "@/components/ui/Toast";
import { FREE_SHIPPING_THRESHOLD } from "@/data/mock";
import { ROUTES } from "@/constants/routes";

export function CartPageClient() {
  const router = useRouter();
  const { items, isLoaded, totalCount, subtotal, updateQuantity, removeItem } =
    useCart();
  const { toast } = useToast();

  return (
    <div className="mx-auto flex w-full max-w-7xl flex-1 flex-col gap-8 px-4 py-8 sm:px-6">
      <h1 className="text-3xl font-bold text-foreground">
        Shopping Cart
        {totalCount > 0 && (
          <span className="text-lg font-medium text-muted-foreground">
            {" "}
            ({totalCount})
          </span>
        )}
      </h1>

      {!isLoaded ? (
        <div className="flex flex-col gap-4" aria-busy="true" aria-label="Loading cart">
          <Skeleton className="h-24 w-full" />
          <Skeleton className="h-24 w-full" />
          <Skeleton className="h-24 w-full" />
        </div>
      ) : items.length === 0 ? (
        <EmptyState
          icon={<FaShoppingBag aria-hidden="true" className="size-7" />}
          title="Your cart is empty"
          description="You haven't added any products yet — start shopping now."
          action={
            <Link href={ROUTES.PRODUCTS}>
              <Button size="lg">Start Shopping</Button>
            </Link>
          }
        />
      ) : (
        <div className="grid items-start gap-8 lg:grid-cols-[1fr_360px]">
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
                onRemove={() => {
                  removeItem(item.productId, item.selectedSize, item.selectedColor);
                  toast({
                    type: "info",
                    title: "Removed from cart",
                    message: item.name,
                  });
                }}
              />
            ))}
          </ul>

          <aside className="flex flex-col gap-4 rounded-xl border border-border bg-surface p-5 lg:sticky lg:top-24">
            <CartSummary
              subtotal={subtotal}
              shippingFee={0}
              freeShippingThreshold={FREE_SHIPPING_THRESHOLD}
              shippingAtCheckout
              checkoutLabel="Proceed to Checkout"
              onCheckout={() => router.push(ROUTES.CHECKOUT)}
            />
            <Link
              href={ROUTES.PRODUCTS}
              className="text-center text-sm font-medium text-muted-foreground transition-colors hover:text-foreground"
            >
              Continue shopping
            </Link>
          </aside>
        </div>
      )}
    </div>
  );
}