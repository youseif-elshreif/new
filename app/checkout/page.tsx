import type { Metadata } from "next";
import { CheckoutPageClient } from "@/components/checkout/CheckoutPageClient";

export const metadata: Metadata = {
  title: "Checkout | Pilot Store",
  description:
    "Complete your order with cash on delivery and fast nationwide shipping.",
};

export default function CheckoutPage() {
  return <CheckoutPageClient />;
}