import { mockHeroSlides } from "@/data/mock";
import type { HeroSlide } from "@/types/heroSlide";

function delay(ms: number): Promise<void> {
  return new Promise((resolve) => setTimeout(resolve, ms));
}

/**
 * TODO: Replace with a real call through apiClient once the GET /hero-slides
 * endpoint contract is confirmed. Returns mock data for now.
 */
export async function fetchHeroSlides(): Promise<HeroSlide[]> {
  await delay(300);
  return mockHeroSlides;
}