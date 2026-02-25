import { FavoritesPageClient } from "@/components/shared/favorites-page-client";
import { createMetadata } from "@/lib/seo";

export const metadata = createMetadata({
  title: "Favorites",
  description: "Review and compare your saved Apex listings.",
  path: "/favorites",
});

export default function FavoritesPage() {
  return <FavoritesPageClient />;
}

