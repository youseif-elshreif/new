import type { Metadata } from "next";
import { CartPageClient } from "@/components/cart/CartPageClient";

export const metadata: Metadata = {
  title: "Shopping Cart | Pilot Store",
  description:
    "Review your cart before checkout — cash on delivery and fast nationwide shipping.",
};

export default function CartPage() {
  return <CartPageClient />;
}