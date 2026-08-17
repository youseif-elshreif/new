"use client";

import { Group, Section } from "@/components/testing/Section";
import { AnnouncementBar } from "@/components/layout/AnnouncementBar";
import { Header } from "@/components/layout/Header";
import { HeroSlider } from "@/components/layout/HeroSlider";
import { Footer } from "@/components/layout/Footer";
import { mockAnnouncementMessages, mockHeroSlides } from "@/data/mock";

export function LayoutSection() {
  return (
    <Section title="Layout">
      <Group title="AnnouncementBar" description="Auto-rotating messages with a dismiss button">
        <div className="w-full -m-5">
          <AnnouncementBar messages={mockAnnouncementMessages} />
        </div>
      </Group>

      <Group title="Header" description="Logo + links + search/wishlist/cart icons with counters + mobile menu">
        <div className="w-full -m-5">
          <Header />
        </div>
      </Group>

      <Group title="HeroSlider" description="Image slider with CTA buttons and navigation dots">
        <div className="w-full -m-5">
          <HeroSlider slides={mockHeroSlides} />
        </div>
      </Group>

      <Group title="Footer">
        <div className="w-full -m-5">
          <Footer />
        </div>
      </Group>
    </Section>
  );
}