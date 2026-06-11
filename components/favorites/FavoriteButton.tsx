"use client";

import { useEffect, useState } from "react";

export function FavoriteButton({ placeId }: { placeId: string }) {
  const [favoriteId, setFavoriteId] = useState<string | null>(null);
  const [isSaving, setIsSaving] = useState(false);

  useEffect(() => {
    let isMounted = true;
    fetch("/api/favorites")
      .then((response) => response.json())
      .then((data: { favorites?: Array<{ id: string; place_id: string }> }) => {
        if (!isMounted) {
          return;
        }
        const existing = data.favorites?.find((item) => item.place_id === placeId);
        setFavoriteId(existing?.id ?? null);
      })
      .catch(() => undefined);

    return () => {
      isMounted = false;
    };
  }, [placeId]);

  async function toggleFavorite() {
    setIsSaving(true);

    if (favoriteId) {
      const response = await fetch(`/api/favorites/${favoriteId}`, {
        method: "DELETE"
      });
      if (response.ok) {
        setFavoriteId(null);
      }
    } else {
      const response = await fetch("/api/favorites", {
        method: "POST",
        headers: { "Content-Type": "application/json" },
        body: JSON.stringify({ place_id: placeId })
      });
      if (response.ok) {
        const data = (await response.json()) as { favorite?: { id: string } };
        setFavoriteId(data.favorite?.id ?? null);
      }
    }

    setIsSaving(false);
  }

  return (
    <button
      type="button"
      className="inline-flex min-h-11 items-center justify-center border border-black bg-white px-4 py-2 text-sm font-medium text-black transition hover:bg-black hover:text-white disabled:opacity-60"
      disabled={isSaving}
      onClick={toggleFavorite}
    >
      {isSaving ? "Saving..." : favoriteId ? "Saved" : "Add to favorites"}
    </button>
  );
}
