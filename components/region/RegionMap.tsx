import { RegionList } from "@/components/region/RegionList";
import { AppMap } from "@/components/maps/AppMap";
import type { City, Place, Region } from "@/lib/types";

export function RegionMap({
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
    <section className="grid gap-4">
      <AppMap places={places} cities={cities} title="Region travel map" />
      <RegionList
        countrySlug={countrySlug}
        regions={regions}
        cities={cities}
        places={places}
      />
    </section>
  );
}
