import { notFound } from "next/navigation";
import { AppMap } from "@/components/maps/AppMap";
import { ButtonLink } from "@/components/ui/Button";
import { SectionHeading } from "@/components/ui/Card";
import { ItineraryCard } from "@/components/travel/ItineraryCard";
import { LocalTime } from "@/components/travel/LocalTime";
import { PlaceCard } from "@/components/travel/PlaceCard";
import {
  getCityBySlug,
  getCountryBySlug,
  getPlacesByCity,
  getRegionBySlug,
  getTemplatesForCity,
  getLocalTips
} from "@/lib/db";
import { mapLink } from "@/lib/time";

export default async function RegionCityPage({
  params
}: {
  params: Promise<{ countrySlug: string; regionSlug: string; citySlug: string }>;
}) {
  const { countrySlug, regionSlug, citySlug } = await params;
  const [country, region, city] = await Promise.all([
    getCountryBySlug(countrySlug),
    getRegionBySlug(regionSlug),
    getCityBySlug(citySlug)
  ]);

  if (
    !country ||
    !region ||
    !city ||
    region.country_id !== country.id ||
    city.country_id !== country.id ||
    city.region_id !== region.id
  ) {
    notFound();
  }

  const [places, templates, allTips] = await Promise.all([
    getPlacesByCity(city.id),
    getTemplatesForCity(city.id),
    getLocalTips()
  ]);
  const tips = allTips.filter((tip) => tip.city_id === city.id || tip.region_id === region.id);

  return (
    <main className="mx-auto max-w-6xl px-4 py-10">
      <section className="grid gap-8 lg:grid-cols-[1fr_20rem]">
        <div>
          <p className="text-sm font-semibold text-neutral-500">
            {country.name} / {region.name}
          </p>
          <h1 className="mt-3 text-5xl font-semibold">{city.name}</h1>
          <p className="mt-5 max-w-3xl text-lg leading-8 text-neutral-600">
            {city.short_description}
          </p>
          <div className="mt-6 flex flex-wrap gap-3">
            <ButtonLink
              href={`/planner?country=${country.slug}&region=${region.slug}&city=${city.slug}`}
            >
              Plan this city
            </ButtonLink>
            <ButtonLink
              href={mapLink(city.latitude, city.longitude, city.name)}
              variant="secondary"
            >
              Open map
            </ButtonLink>
          </div>
        </div>
        <dl className="grid gap-4 border border-neutral-200 p-5 text-sm">
          <div>
            <dt className="font-medium">Local time</dt>
            <dd className="mt-1 text-neutral-600">
              <LocalTime timezone={country.timezone} />
            </dd>
          </div>
          <div>
            <dt className="font-medium">Best for</dt>
            <dd className="mt-1 text-neutral-600">{city.best_for || "Travel"}</dd>
          </div>
        </dl>
      </section>

      <section className="mt-12">
        <AppMap places={places} cities={[city]} title={`${city.name} places`} />
      </section>

      <section className="mt-12">
        <SectionHeading title="Top places" eyebrow="Tourist places" />
        <div className="grid gap-4 md:grid-cols-3">
          {places.map((place) => (
            <PlaceCard key={place.id} place={place} />
          ))}
        </div>
      </section>

      <section className="mt-12 grid gap-8 lg:grid-cols-[1fr_22rem]">
        <div>
          <SectionHeading title="Related itinerary templates" eyebrow="Planner" />
          <div className="grid gap-4 md:grid-cols-2">
            {templates.map((template) => (
              <ItineraryCard key={template.id} template={template} />
            ))}
          </div>
        </div>
        <aside className="border border-neutral-200 p-5">
          <h2 className="text-xl font-semibold">Local tips</h2>
          <ul className="mt-4 grid gap-4">
            {tips.map((tip) => (
              <li key={tip.id} className="border-t border-neutral-100 pt-4">
                <p className="text-sm font-medium">{tip.title}</p>
                <p className="mt-1 text-sm leading-6 text-neutral-600">{tip.tip}</p>
              </li>
            ))}
          </ul>
        </aside>
      </section>
    </main>
  );
}
