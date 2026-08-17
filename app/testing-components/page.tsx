import Link from "next/link";
import { UIPrimitivesSection } from "@/components/testing/UIPrimitivesSection";
import { SharedSection } from "@/components/testing/SharedSection";
import { LayoutSection } from "@/components/testing/LayoutSection";
import { StorefrontSection } from "@/components/testing/StorefrontSection";
import { CartSection } from "@/components/testing/CartSection";
import { CheckoutSection } from "@/components/testing/CheckoutSection";
import { AdminSection } from "@/components/testing/AdminSection";
import { ROUTES } from "@/constants/routes";

export default function TestingComponentsPage() {
  return (
    <main className="min-h-screen bg-background">
      <div className="bg-primary px-4 py-8 text-primary-foreground sm:px-6">
        <div className="mx-auto max-w-6xl">
          <Link
            href={ROUTES.HOME}
            className="mb-3 inline-block text-sm text-primary-foreground/70 underline-offset-4 hover:underline"
          >
            ← Back to Home
          </Link>
          <h1 className="text-3xl font-bold">Component Testing Page</h1>
          <p className="mt-2 max-w-2xl text-sm text-primary-foreground/80">
            Internal developer page to review the entire design system in one
            place before wiring up the real pages. Every component is rendered
            live with mock data.
          </p>
        </div>
      </div>

      <div className="mx-auto max-w-6xl px-4 sm:px-6">
        <UIPrimitivesSection />
        <SharedSection />
        <LayoutSection />
        <StorefrontSection />
        <CartSection />
        <CheckoutSection />
        <AdminSection />
      </div>
    </main>
  );
}