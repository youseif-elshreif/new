import { CATEGORY } from "@/constants/categories";
import type { Category } from "@/types/category";

export const ROUTES = {
  HOME: "/",
  PRODUCTS: "/products",
  PERFUMES: "/product/perfumes",
  CLOTHING: "/product/clothes",
  CATEGORY: (category: Category) =>
    category === CATEGORY.PERFUMES ? "/product/perfumes" : "/product/clothes",
  PRODUCT: (category: Category, slug: string) =>
    category === CATEGORY.PERFUMES
      ? `/product/perfumes/${slug}`
      : `/product/clothes/${slug}`,
  CART: "/cart",
  CHECKOUT: "/checkout",
  THANK_YOU: "/checkout/thank-you",
  FAVORITES: "/favorites",
  CONTACT: "/contact",
  ADMIN: "/admin",
  ADMIN_LOGIN: "/admin/login",
  ADMIN_PRODUCTS: "/admin/products",
  ADMIN_PRODUCT_EDIT: (id: string) => `/admin/products/${id}`,
  ADMIN_ORDERS: "/admin/orders",
  ADMIN_ANNOUNCEMENT_BAR: "/admin/announcement-bar",
  ADMIN_HERO_SLIDES: "/admin/hero-slides",
  TESTING_COMPONENTS: "/testing-components",
} as const;