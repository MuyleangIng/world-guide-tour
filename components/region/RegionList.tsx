import { RegionCard } from "@/components/region/RegionCard";
import type { City, Place, Region } from "@/lib/types";

export function RegionList({
  countrySlug,
  regions,
  cities,
  places
}: {
  countrySlug: string;
  regions: Region[];
  cities: City[];
  places: Place[];
}) {
  return (
    <div className="grid gap-4 md:grid-cols-2 lg:grid-cols-3">
      {regions.map((region) => (
        <RegionCard
          key={region.id}
          countrySlug={countrySlug}
          region={region}
          cityCount={cities.filter((city) => city.region_id === region.id).length}
          placeCount={places.filter((place) => place.region_id === region.id).length}
        />
      ))}
    </div>
  );
}
