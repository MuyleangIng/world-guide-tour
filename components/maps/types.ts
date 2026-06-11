import type { City, Place } from "@/lib/types";

export type MapPoint = {
  id: string;
  name: string;
  slug?: string;
  href?: string;
  latitude: number;
  longitude: number;
  kind: "city" | "place";
  category?: string | null;
  rating?: number | null;
  opening_hours?: string | null;
  ticket_price?: string | null;
  estimated_duration?: string | null;
  best_time_to_visit?: string | null;
  google_place_id?: string | null;
  placeId?: string;
};

export type MapViewProps = {
  points: MapPoint[];
  center?: { lat: number; lng: number };
  zoom?: number;
  title?: string;
};

export function hasCoordinates(point: {
  latitude?: number | null;
  longitude?: number | null;
}) {
  return typeof point.latitude === "number" && typeof point.longitude === "number";
}

export function toMapPoints({
  places,
  cities = []
}: {
  places: Place[];
  cities?: City[];
}) {
  return [
    ...cities.filter(hasCoordinates).map((city) => ({
      id: `city-${city.id}`,
      name: city.name,
      slug: city.slug,
      latitude: city.latitude as number,
      longitude: city.longitude as number,
      kind: "city" as const,
      category: city.best_for || "City"
    })),
    ...places.filter(hasCoordinates).map((place) => ({
      id: `place-${place.id}`,
      name: place.name,
      slug: place.slug,
      href: `/place/${place.slug}`,
      latitude: place.latitude as number,
      longitude: place.longitude as number,
      kind: "place" as const,
      category: place.category,
      rating: place.rating,
      opening_hours: place.opening_hours,
      ticket_price: place.ticket_price,
      estimated_duration: place.estimated_duration,
      best_time_to_visit: place.best_time_to_visit,
      google_place_id: place.google_place_id,
      placeId: place.id
    }))
  ];
}

