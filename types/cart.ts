import type { Category } from "@/types/category";

export interface CartItem {
  productId: string;
  slug: string;
  name: string;
  image: string;
  price: number;
  quantity: number;
  category: Category;
  selectedSize?: string;
  selectedColor?: string;
}