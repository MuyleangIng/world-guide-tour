import type { Metadata } from "next";
import { notFound } from "next/navigation";
import { AppMap } from "@/components/maps/AppMap";
import { ButtonLink } from "@/components/ui/Button";
import { SectionHeading } from "@/components/ui/Card";
import { CityCard } from "@/components/travel/CityCard";
import { ItineraryCard } from "@/components/travel/ItineraryCard";
import { LocalTime } from "@/components/travel/LocalTime";
import { PlaceCard } from "@/components/travel/PlaceCard";
import { RecommendationList } from "@/components/travel/RecommendationList";
import {
  getCitiesByRegion,
  getCountryBySlug,
  getPlacesByRegion,
  getRecommendationsForRegion,
  getRegionBySlug,
  getRegionsByCountry,
  getTemplatesForRegion,
  getTipsByRegion
} from "@/lib/db";
import { getRegionLabel } from "@/lib/region-label";

export async function generateMetadata({
  params
}: {
  params: Promise<{ countrySlug: string; regionSlug: string }>;
}): Promise<Metadata> {
  const { regionSlug } = await params;
  const region = await getRegionBySlug(regionSlug);
  return {
    title: region ? `${region.name} Travel Guide` : "Region Travel Guide",
    description: region?.short_description
  };
}

export default async function RegionDetailPage({
  params
}: {
  params: Promise<{ countrySlug: string; regionSlug: string }>;
}) {
  const { countrySlug, regionSlug } = await params;
  const [country, region] = await Promise.all([
    getCountryBySlug(countrySlug),
    getRegionBySlug(regionSlug)
  ]);

  if (!country || !region || region.country_id !== country.id) {
    notFound();
  }

  const [cities, places, templates, tips, recommendations, relatedRegions] =
    await Promise.all([
      getCitiesByRegion(region.id),
      getPlacesByRegion(region.id),
      getTemplatesForRegion(region.id),
      getTipsByRegion(region.id),
      getRecommendationsForRegion(region.id),
      getRegionsByCountry(country.id)
    ]);

  return (
    <main className="mx-auto max-w-6xl px-4 py-10">
      <section className="grid gap-8 lg:grid-cols-[1fr_20rem]">
        <div>
          <p className="text-sm font-semibold uppercase tracking-wide text-neutral-500">
            {country.name} {getRegionLabel(country.name)}
          </p>
          <h1 className="mt-3 text-5xl font-semibold">
            {region.name} Travel Guide
          </h1>
          <p className="mt-5 max-w-3xl text-lg leading-8 text-neutral-600">
            {region.short_description || "This region guide is coming soon."}
          </p>
          <div className="mt-6 flex flex-wrap gap-3">
            <ButtonLink
              href={`/planner?country=${country.slug}&region=${region.slug}`}
            >
              Plan this region
            </ButtonLink>
            <ButtonLink href={`/country/${country.slug}/regions`} variant="secondary">
              All regions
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
            <dt className="font-medium">Type</dt>
            <dd className="mt-1 text-neutral-600">{region.type || "Region"}</dd>
          </div>
          <div>
            <dt className="font-medium">Capital</dt>
            <dd className="mt-1 text-neutral-600">{region.capital || "Set soon"}</dd>
          </div>
        </dl>
      </section>

      <section className="mt-12">
        <AppMap places={places} cities={cities} title={`${region.name} map`} />
      </section>

      <section className="mt-12">
        <SectionHeading title="Cities and districts" eyebrow="Explore" />
        <div className="grid gap-4 md:grid-cols-2">
          {cities.map((city) => (
            <CityCard key={city.id} city={city} country={country} />
          ))}
        </div>
      </section>

      <section className="mt-12">
        <SectionHeading title="Tourist places" eyebrow="Places" />
        <div className="grid gap-4 md:grid-cols-3">
          {places.map((place) => (
            <PlaceCard key={place.id} place={place} />
          ))}
        </div>
      </section>

      <section className="mt-12 grid gap-8 lg:grid-cols-[1fr_22rem]">
        <div>
          <SectionHeading title="Itinerary templates" eyebrow="Planner" />
          <div className="grid gap-4">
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

      <section className="mt-12">
        <SectionHeading title="Recommendations" eyebrow="Ranked lists" />
        <RecommendationList recommendations={recommendations.slice(0, 4)} />
      </section>

      <section className="mt-12">
        <SectionHeading title="Related regions" eyebrow={country.name} />
        <div className="flex flex-wrap gap-2">
          {relatedRegions
            .filter((item) => item.id !== region.id)
            .slice(0, 8)
            .map((item) => (
              <ButtonLink
                key={item.id}
                href={`/country/${country.slug}/region/${item.slug}`}
                variant="secondary"
              >
                {item.name}
              </ButtonLink>
            ))}
        </div>
      </section>
    </main>
  );
}
