export const CATEGORY = {
  PERFUMES: "perfumes",
  CLOTHING: "clothing",
} as const;

export type Category = (typeof CATEGORY)[keyof typeof CATEGORY];

export const CATEGORY_LABELS: Record<Category, string> = {
  [CATEGORY.PERFUMES]: "Perfumes",
  [CATEGORY.CLOTHING]: "Clothes",
};