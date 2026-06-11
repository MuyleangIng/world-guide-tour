import { AdminHeader } from "@/components/admin/AdminHeader";
import { ResourceManager } from "@/components/admin/ResourceManager";
import {
  getCities,
  getCountries,
  getRegions,
  getPlaces,
  listResource
} from "@/lib/db";
import {
  adminResourceConfigs,
  type AdminResourceSlug
} from "@/lib/resource-config";
import type { ResourceName } from "@/lib/types";

function toRows(items: Array<Record<string, unknown>>) {
  return items.map((item) => ({
    ...item,
    id: String(item.id)
  }));
}

export async function ResourcePage({ slug }: { slug: AdminResourceSlug }) {
  const config = adminResourceConfigs[slug];
  const [items, countries, regions, cities, places] = await Promise.all([
    listResource(config.table as ResourceName),
    getCountries(),
    getRegions(),
    getCities(),
    getPlaces()
  ]);

  return (
    <>
      <AdminHeader title={config.title} />
      <main className="px-5 py-6">
        <ResourceManager
          config={config}
          initialItems={toRows(items as Array<Record<string, unknown>>)}
          options={{
            countries: countries.map((country) => ({
              id: country.id,
              label: country.name
            })),
            regions: regions.map((region) => ({
              id: region.id,
              label: region.name
            })),
            cities: cities.map((city) => ({
              id: city.id,
              label: city.name
            })),
            places: places.map((place) => ({
              id: place.id,
              label: place.name
            }))
          }}
        />
      </main>
    </>
  );
}
