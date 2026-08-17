import type { Metadata } from "next";
import { FavoritesPageClient } from "@/components/storefront/FavoritesPageClient";

export const metadata: Metadata = {
  title: "Favorites | Pilot Store",
  description:
    "Your saved perfumes and clothes at Pilot Store — ready to add to the cart.",
};

export default function FavoritesPage() {
  return <FavoritesPageClient />;
}