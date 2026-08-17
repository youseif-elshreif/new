"use client";

import { useState } from "react";
import { Group, Section } from "@/components/testing/Section";
import { ProductCard } from "@/components/shared/ProductCard";
import { CategoryCard } from "@/components/shared/CategoryCard";
import { PriceTag } from "@/components/shared/PriceTag";
import { ColorSwatch } from "@/components/shared/ColorSwatch";
import { SizeSelector } from "@/components/shared/SizeSelector";
import { QuantityStepper } from "@/components/shared/QuantityStepper";
import { RatingStars } from "@/components/shared/RatingStars";
import { mockProducts } from "@/data/mock";
import { ROUTES } from "@/constants/routes";

function QuantityDemo() {
  const [value, setValue] = useState(2);
  return <QuantityStepper value={value} onChange={setValue} max={9} />;
}

function RatingDemo() {
  const [value, setValue] = useState(3);
  return (
    <div className="flex flex-col gap-2">
      <RatingStars value={value} onChange={setValue} size="lg" showValue />
      <RatingStars value={4.5} readonly showValue />
    </div>
  );
}

export function SharedSection() {
  const perfume = mockProducts[0];
  const clothing = mockProducts[4];

  return (
    <Section title="Shared">
      <Group
        title="ProductCard"
        description="Single card (discriminated union) — perfume with size/price, and clothing with size and color"
      >
        <div className="w-full sm:w-64">
          <ProductCard product={perfume} />
        </div>
        <div className="w-full sm:w-64">
          <ProductCard product={clothing} />
        </div>
        <div className="w-full sm:w-64">
          <ProductCard product={mockProducts[2]} />
        </div>
      </Group>

      <Group title="CategoryCard" description="Main category cards">
        <div className="w-full max-w-xs">
          <CategoryCard
            name="Perfumes"
            description="Niche fragrances from the finest houses"
            image="/placeholders/category-perfumes.svg"
            href={ROUTES.CATEGORY("perfumes")}
            productCount={4}
          />
        </div>
        <div className="w-full max-w-xs">
          <CategoryCard
            name="Clothing"
            description="Cotton clothing with modern cuts"
            image="/placeholders/category-clothing.svg"
            href={ROUTES.CATEGORY("clothing")}
            productCount={4}
          />
        </div>
      </Group>

      <Group title="PriceTag">
        <PriceTag price={450} />
        <PriceTag price={1200} compareAtPrice={1500} />
        <PriceTag price={350} compareAtPrice={420} size="sm" />
      </Group>

      <Group title="ColorSwatch">
        <ColorSwatch name="White" hex="#F5F5F0" selected />
        <ColorSwatch name="Black" hex="#171717" />
        <ColorSwatch name="Beige" hex="#D6C6AE" selected />
        <ColorSwatch name="Navy" hex="#1F2A44" />
        <ColorSwatch name="Olive" hex="#4A5D3A" />
      </Group>

      <Group title="SizeSelector">
        <SizeSelector
          sizes={["S", "M", "L", "XL", "XXL"]}
          selected="M"
          label="Size"
        />
      </Group>

      <Group title="QuantityStepper">
        <QuantityDemo />
      </Group>

      <Group title="RatingStars">
        <RatingDemo />
      </Group>
    </Section>
  );
}