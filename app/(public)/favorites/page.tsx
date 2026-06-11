import type { Metadata } from "next";
import { FavoritesDrawer } from "@/components/favorites/FavoritesDrawer";
import { SectionHeading } from "@/components/ui/Card";
import { getFavoritesBySession, getPlaces } from "@/lib/db";
import { getSessionId } from "@/lib/favorites";

export const metadata: Metadata = {
  title: "Favorites"
};

export default async function FavoritesPage() {
  const sessionId = await getSessionId();
  const [favorites, places] = await Promise.all([
    sessionId ? getFavoritesBySession(sessionId) : Promise.resolve([]),
    getPlaces()
  ]);

  return (
    <main className="mx-auto max-w-6xl px-4 py-10">
      <SectionHeading
        eyebrow="Anonymous session"
        title="Favorites"
        description="Saved places stay attached to this browser session. Google login can attach them to an account later."
      />
      <FavoritesDrawer
        initialFavorites={favorites.map((favorite) => ({
          ...favorite,
          place: places.find((place) => place.id === favorite.place_id) ?? null
        }))}
      />
    </main>
  );
}
