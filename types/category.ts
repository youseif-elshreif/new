import type { CATEGORY } from "@/constants/categories";

export type Category = (typeof CATEGORY)[keyof typeof CATEGORY];

export interface CategoryCardData {
  name: string;
  description?: string;
  image: string;
  href: string;
  productCount?: number;
}