import { AppMap } from "@/components/maps/AppMap";
import type { Place } from "@/lib/types";

export function PlaceMap({ place }: { place: Place }) {
  return <AppMap places={[place]} title={`${place.name} map`} zoom={14} />;
}

