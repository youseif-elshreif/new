import { mockCategories, mockProducts } from "@/data/mock";
import { CATEGORY, CATEGORY_LABELS } from "@/constants/categories";
import { ROUTES } from "@/constants/routes";
import { isPerfume } from "@/types/product";
import type { CategoryCardData } from "@/types/category";

function delay(ms: number): Promise<void> {
  return new Promise((resolve) => setTimeout(resolve, ms));
}

const CATEGORY_DESCRIPTIONS: Record<string, string> = {
  [CATEGORY.PERFUMES]: "Niche fragrances from the finest houses",
  [CATEGORY.CLOTHING]: "Cotton clothing with modern cuts",
};

const CATEGORY_IMAGES: Record<string, string> = {
  [CATEGORY.PERFUMES]: "/placeholders/category-perfumes.svg",
  [CATEGORY.CLOTHING]: "/placeholders/category-clothing.svg",
};

/**
 * TODO: Replace with a real call through apiClient once the GET /categories
 * endpoint contract is confirmed. Returns mock data for now.
 */
export async function fetchCategories(): Promise<CategoryCardData[]> {
  await delay(300);
  const perfumeCount = mockProducts.filter((p) => isPerfume(p)).length;
  return mockCategories.map((cat) => ({
    name: CATEGORY_LABELS[cat],
    description: CATEGORY_DESCRIPTIONS[cat],
    image: CATEGORY_IMAGES[cat],
    href: ROUTES.CATEGORY(cat),
    productCount: cat === CATEGORY.PERFUMES ? perfumeCount : mockProducts.length - perfumeCount,
  }));
}