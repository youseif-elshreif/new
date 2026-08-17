import { mockProducts } from "@/data/mock";
import type { Category } from "@/types/category";
import type { Product } from "@/types/product";
import type { ProductSort } from "@/types/filters";

export interface ProductQueryParams {
  category?: Category;
  sort?: ProductSort;
  minPrice?: number;
  maxPrice?: number;
  page?: number;
  pageSize?: number;
}

export interface ProductListResult {
  items: Product[];
  total: number;
  page: number;
  pageSize: number;
  pageCount: number;
}

function delay(ms: number): Promise<void> {
  return new Promise((resolve) => setTimeout(resolve, ms));
}

/**
 * TODO: Replace with a real call through apiClient once the GET /products
 * endpoint contract is confirmed. Returns mock data for now, simulating the
 * filtering / sorting / pagination the backend is expected to perform.
 */
export async function fetchProducts(
  params: ProductQueryParams = {},
): Promise<ProductListResult> {
  const {
    category,
    sort = "newest",
    minPrice,
    maxPrice,
    page = 1,
    pageSize = 12,
  } = params;

  await delay(300);

  let list = [...mockProducts];

  if (category) {
    list = list.filter((p) => p.category === category);
  }
  if (minPrice !== undefined) {
    list = list.filter((p) => p.price >= minPrice);
  }
  if (maxPrice !== undefined) {
    list = list.filter((p) => p.price <= maxPrice);
  }

  if (sort === "price-asc") {
    list.sort((a, b) => a.price - b.price);
  } else if (sort === "price-desc") {
    list.sort((a, b) => b.price - a.price);
  }

  const total = list.length;
  const pageCount = Math.max(1, Math.ceil(total / pageSize));
  const safePage = Math.min(Math.max(1, page), pageCount);
  const start = (safePage - 1) * pageSize;
  const items = list.slice(start, start + pageSize);

  return { items, total, page: safePage, pageSize, pageCount };
}

/**
 * Fetch a single product by slug. Optionally scoped to a category so a
 * perfume slug never resolves to a clothing product (and vice versa).
 * TODO: Replace with a real call through apiClient once the GET
 * /products/:slug endpoint contract is confirmed.
 */
export async function fetchProductBySlug(
  slug: string,
  category?: Category,
): Promise<Product | null> {
  await delay(200);
  const product = mockProducts.find(
    (p) => p.slug === slug && (!category || p.category === category),
  );
  return product ?? null;
}