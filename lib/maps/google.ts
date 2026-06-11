export function getGoogleMapsSearchUrl(point: {
  name?: string;
  latitude?: number | null;
  longitude?: number | null;
  google_place_id?: string | null;
  googlePlaceId?: string | null;
}) {
  const hasCoordinates =
    typeof point.latitude === "number" && typeof point.longitude === "number";
  const query = hasCoordinates
    ? `${point.latitude},${point.longitude}`
    : point.name || "";

  const params = new URLSearchParams({
    api: "1",
    query
  });

  const placeId = point.google_place_id || point.googlePlaceId;
  if (placeId) {
    params.set("query_place_id", placeId);
  }

  return `https://www.google.com/maps/search/?${params.toString()}`;
}

