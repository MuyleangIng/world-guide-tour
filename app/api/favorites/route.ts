import { NextRequest, NextResponse } from "next/server";
import {
  createResource,
  getFavoritesBySession,
  getPlaces
} from "@/lib/db";
import { getOrCreateSessionId } from "@/lib/favorites";
import type { Favorite } from "@/lib/types";

export async function GET() {
  const sessionId = await getOrCreateSessionId();
  const [favorites, places] = await Promise.all([
    getFavoritesBySession(sessionId),
    getPlaces()
  ]);

  return NextResponse.json({
    favorites: favorites.map((favorite) => ({
      ...favorite,
      place: places.find((place) => place.id === favorite.place_id) ?? null
    }))
  });
}

export async function POST(request: NextRequest) {
  const sessionId = await getOrCreateSessionId();
  const body = (await request.json()) as { place_id?: string; note?: string };
  if (!body.place_id) {
    return NextResponse.json({ error: "Missing place_id" }, { status: 400 });
  }

  const existing = (await getFavoritesBySession(sessionId)).find(
    (favorite) => favorite.place_id === body.place_id
  );
  if (existing) {
    return NextResponse.json({ favorite: existing });
  }

  const favorite = await createResource<Favorite>("favorites", {
    id: `favorite-${crypto.randomUUID()}`,
    session_id: sessionId,
    place_id: body.place_id,
    note: body.note ?? null
  });

  return NextResponse.json({ favorite }, { status: 201 });
}
