"use client";

import Link from "next/link";
import { useRouter } from "next/navigation";
import { FaShoppingBag } from "react-icons/fa";
import { CheckoutForm } from "@/components/checkout/CheckoutForm";
import { OrderSummary } from "@/components/checkout/OrderSummary";
import { EmptyState } from "@/components/ui/EmptyState";
import { Button } from "@/components/ui/Button";
import { Alert } from "@/components/ui/Alert";
import { Skeleton } from "@/components/ui/Skeleton";
import { useCart } from "@/context/CartContext";
import { useToast } from "@/components/ui/Toast";
import { useCreateOrder } from "@/hooks/useCreateOrder";
import type { CheckoutValues } from "@/components/checkout/checkoutSchema";
import type { OrderItem } from "@/types/order";
import { ROUTES } from "@/constants/routes";

export function CheckoutPageClient() {
  const router = useRouter();
  const { items, isLoaded, subtotal, clearCart } = useCart();
  const { toast } = useToast();
  const { submit, error } = useCreateOrder();

  const handleSubmit = async (values: CheckoutValues) => {
    const orderItems: OrderItem[] = items.map((item) => ({
      productId: item.productId,
      name: item.name,
      image: item.image,
      price: item.price,
      quantity: item.quantity,
      selectedSize: item.selectedSize,
      selectedColor: item.selectedColor,
    }));

    const order = await submit({
      customer: { ...values, notes: values.notes || undefined },
      items: orderItems,
      subtotal,
      shipping: 0,
      total: subtotal,
    });

    if (!order) return;

    clearCart();
    toast({ type: "success", title: "Order placed", message: order.id });
    router.push(`${ROUTES.THANK_YOU}?order=${order.id}`);
  };

  return (
    <div className="mx-auto flex w-full max-w-7xl flex-1 flex-col gap-8 px-4 py-8 sm:px-6">
      <h1 className="text-3xl font-bold text-foreground">Checkout</h1>

      {error && (
        <Alert variant="error" title="Something went wrong">
          <p>{error}</p>
        </Alert>
      )}

      {!isLoaded ? (
        <div
          className="grid items-start gap-8 lg:grid-cols-[1fr_360px]"
          aria-busy="true"
          aria-label="Loading checkout"
        >
          <div className="flex flex-col gap-4">
            <Skeleton className="h-40 w-full" />
            <Skeleton className="h-40 w-full" />
          </div>
          <Skeleton className="h-64 w-full" />
        </div>
      ) : items.length === 0 ? (
        <EmptyState
          icon={<FaShoppingBag aria-hidden="true" className="size-7" />}
          title="Your cart is empty"
          description="Add some products before checking out."
          action={
            <Link href={ROUTES.PRODUCTS}>
              <Button size="lg">Start Shopping</Button>
            </Link>
          }
        />
      ) : (
        <div className="grid items-start gap-8 lg:grid-cols-[1fr_360px]">
          <CheckoutForm onSubmit={handleSubmit} />
          <aside className="lg:sticky lg:top-24">
            <OrderSummary items={items} subtotal={subtotal} />
          </aside>
        </div>
      )}
    </div>
  );
}