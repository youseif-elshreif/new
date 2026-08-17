import type { Metadata } from "next";
import Link from "next/link";
import { FaCheckCircle } from "react-icons/fa";
import { Button } from "@/components/ui/Button";
import { ROUTES } from "@/constants/routes";

export const metadata: Metadata = {
  title: "Order Confirmed | Pilot Store",
  description:
    "Your order has been placed — we'll call you to confirm the details before shipping.",
};

interface ThankYouPageProps {
  searchParams: Promise<{ order?: string }>;
}

export default async function ThankYouPage({ searchParams }: ThankYouPageProps) {
  const { order } = await searchParams;

  return (
    <div className="mx-auto flex w-full max-w-2xl flex-1 flex-col items-center justify-center gap-5 px-4 py-16 text-center sm:px-6">
      <span className="flex size-16 items-center justify-center rounded-full bg-success/10 text-success">
        <FaCheckCircle aria-hidden="true" className="size-8" />
      </span>

      <h1 className="text-3xl font-bold text-foreground">
        Thank you! Your order is confirmed.
      </h1>

      {order && (
        <p className="text-sm text-muted-foreground">
          Order number:{" "}
          <span className="font-semibold text-foreground" dir="ltr">
            {order}
          </span>
        </p>
      )}

      <p className="max-w-md text-sm leading-relaxed text-muted-foreground">
        We&apos;ve received your order and will call you shortly to confirm the
        details before shipping. You&apos;ll pay cash on delivery.
      </p>

      <div className="flex flex-col gap-3 sm:flex-row">
        <Link href={ROUTES.PRODUCTS}>
          <Button size="lg">Continue Shopping</Button>
        </Link>
        <Link href={ROUTES.HOME}>
          <Button variant="outline" size="lg">
            Back to Home
          </Button>
        </Link>
      </div>
    </div>
  );
}