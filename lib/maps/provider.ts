export { getGoogleMapsApiKey, getMapProvider } from "@/lib/maps/config";
export type { MapProvider as MapProviderName } from "@/lib/maps/config";
import { getGoogleMapsSearchUrl } from "@/lib/maps/google";

export function googleMapsSearchUrl({
  name,
  latitude,
  longitude,
  googlePlaceId
}: {
  name: string;
  latitude?: number | null;
  longitude?: number | null;
  googlePlaceId?: string | null;
}) {
  return getGoogleMapsSearchUrl({
    name,
    latitude,
    longitude,
    googlePlaceId
  });
}
