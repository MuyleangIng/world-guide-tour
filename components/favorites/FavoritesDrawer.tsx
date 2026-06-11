"use client";

import { useState } from "react";
import Link from "next/link";
import { Button } from "@/components/ui/Button";
import type { Favorite, Place } from "@/lib/types";

type FavoriteWithPlace = Favorite & { place?: Place | null };

export function FavoritesDrawer({
  initialFavorites
}: {
  initialFavorites: FavoriteWithPlace[];
}) {
  const [favorites, setFavorites] = useState(initialFavorites);
  const [message, setMessage] = useState("");

  async function removeFavorite(id: string) {
    const response = await fetch(`/api/favorites/${id}`, { method: "DELETE" });
    if (response.ok) {
      setFavorites((current) => current.filter((item) => item.id !== id));
      setMessage("Removed.");
    }
  }

  async function buildPlan() {
    const response = await fetch("/api/plans", {
      method: "POST",
      headers: { "Content-Type": "application/json" },
      body: JSON.stringify({
        title: "My WorldTrip Favorites Plan",
        days: Math.max(1, Math.min(favorites.length, 7)),
        place_ids: favorites.map((favorite) => favorite.place_id)
      })
    });
    if (response.ok) {
      const data = (await response.json()) as { plan?: { id: string } };
      setMessage(data.plan ? "Plan saved. Open Planner to manage it." : "Plan saved.");
    }
  }

  return (
    <div className="grid gap-5">
      {message ? <p className="text-sm font-medium text-neutral-700">{message}</p> : null}
      <div className="flex flex-wrap gap-3">
        <Button type="button" disabled={!favorites.length} onClick={buildPlan}>
          Build plan from favorites
        </Button>
        <Link
          href="/planner"
          className="inline-flex min-h-11 items-center justify-center border border-black bg-white px-4 py-2 text-sm font-medium"
        >
          Open planner
        </Link>
      </div>
      <div className="grid gap-4 md:grid-cols-2">
        {favorites.map((favorite) => (
          <article key={favorite.id} className="border border-neutral-200 bg-white p-5">
            <p className="text-xs font-semibold uppercase tracking-wide text-neutral-500">
              {favorite.place?.category || "Place"}
            </p>
            <h2 className="mt-2 text-xl font-semibold">
              {favorite.place?.name || favorite.place_id}
            </h2>
            <p className="mt-2 text-sm leading-6 text-neutral-600">
              {favorite.place?.short_description || "Details are being verified."}
            </p>
            <div className="mt-4 flex flex-wrap gap-2">
              {favorite.place ? (
                <Link
                  href={`/place/${favorite.place.slug}`}
                  className="inline-flex min-h-10 items-center border border-black px-3 text-sm font-medium"
                >
                  Open place
                </Link>
              ) : null}
              <button
                type="button"
                className="inline-flex min-h-10 items-center border border-neutral-300 px-3 text-sm font-medium"
                onClick={() => removeFavorite(favorite.id)}
              >
                Remove
              </button>
            </div>
          </article>
        ))}
      </div>
    </div>
  );
}
