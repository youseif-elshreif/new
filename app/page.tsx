import { HeroSlider } from "@/components/layout/HeroSlider";
import { CategoryGrid } from "@/components/storefront/CategoryGrid";
import { FeaturedProductsTabs } from "@/components/storefront/FeaturedProductsTabs";
import { TrustBadges } from "@/components/storefront/TrustBadges";

export default function Home() {
  return (
    <div className="flex flex-1 flex-col">
      <HeroSlider />

      <section className="mx-auto w-full max-w-7xl px-4 py-12 sm:px-6 md:py-16">
        <CategoryGrid />
      </section>

      <section className="mx-auto w-full max-w-7xl px-4 pb-12 sm:px-6 md:pb-16">
        <FeaturedProductsTabs />
      </section>

      <TrustBadges />
    </div>
  );
}