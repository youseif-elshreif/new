import { CATEGORY } from "@/constants/categories";
import type { Category } from "@/types/category";

export interface BaseProduct {
  id: string;
  slug: string;
  name: string;
  shortDescription: string;
  longDescription: string;
  price: number;
  compareAtPrice?: number;
  images: string[];
  category: Category;
  isNew?: boolean;
  isBestSeller?: boolean;
  rating?: number;
  ratingCount?: number;
}

export interface PerfumeProduct extends BaseProduct {
  category: typeof CATEGORY.PERFUMES;
  sizes: { label: string; sku: string; price: number }[];
}

export interface ClothingProduct extends BaseProduct {
  category: typeof CATEGORY.CLOTHING;
  sizes: string[];
  colors: { name: string; hex: string; sku: string }[];
}

export type Product = PerfumeProduct | ClothingProduct;

export function isPerfume(product: Product): product is PerfumeProduct {
  return product.category === CATEGORY.PERFUMES;
}

export function isClothing(product: Product): product is ClothingProduct {
  return product.category === CATEGORY.CLOTHING;
}