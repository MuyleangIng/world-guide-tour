import type { Metadata } from "next";
import { notFound } from "next/navigation";
import { AppMap } from "@/components/maps/AppMap";
import { RegionMap } from "@/components/region/RegionMap";
import { ButtonLink } from "@/components/ui/Button";
import { SectionHeading } from "@/components/ui/Card";
import { CityCard } from "@/components/travel/CityCard";
import { ItineraryCard } from "@/components/travel/ItineraryCard";
import { LocalTime } from "@/components/travel/LocalTime";
import { PlaceCard } from "@/components/travel/PlaceCard";
import { RecommendationList } from "@/components/travel/RecommendationList";
import {
  getCitiesByCountry,
  getCountries,
  getCountryBySlug,
  getPlacesByCountry,
  getRecommendationsForCountry,
  getRegionsByCountry,
  getTemplatesForCountry,
  getTipsByCountry
} from "@/lib/db";
import { getRegionPluralLabel } from "@/lib/region-label";

export async function generateStaticParams() {
  const countries = await getCountries();
  return countries.map((country) => ({ countrySlug: country.slug }));
}

export async function generateMetadata({
  params
}: {
  params: Promise<{ countrySlug: string }>;
}): Promise<Metadata> {
  const { countrySlug } = await params;
  const country = await getCountryBySlug(countrySlug);

  return {
    title: country ? `${country.name} Travel Guide` : "Country Travel Guide",
    description: country?.short_description
  };
}

export default async function CountryDetailPage({
  params
}: {
  params: Promise<{ countrySlug: string }>;
}) {
  const { countrySlug } = await params;
  const country = await getCountryBySlug(countrySlug);

  if (!country) {
    notFound();
  }

  const [regions, cities, places, templates, tips, recommendations] = await Promise.all([
    getRegionsByCountry(country.id),
    getCitiesByCountry(country.id),
    getPlacesByCountry(country.id),
    getTemplatesForCountry(country.id),
    getTipsByCountry(country.id),
    getRecommendationsForCountry(country.id)
  ]);

  return (
    <main className="mx-auto max-w-6xl px-4 py-10">
      <section className="grid gap-8 lg:grid-cols-[1fr_20rem]">
        <div>
          <p className="text-sm font-semibold text-neutral-500">
            {country.flag_emoji || country.code || "Country"}
          </p>
          <h1 className="mt-3 text-5xl font-semibold">{country.name}</h1>
          <p className="mt-5 max-w-3xl text-lg leading-8 text-neutral-600">
            {country.short_description}
          </p>
          <div className="mt-6">
            <ButtonLink href={`/planner?country=${country.slug}`}>
              Plan this country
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
            <dt className="font-medium">Capital</dt>
            <dd className="mt-1 text-neutral-600">{country.capital}</dd>
          </div>
          <div>
            <dt className="font-medium">Currency</dt>
            <dd className="mt-1 text-neutral-600">{country.currency}</dd>
          </div>
          <div>
            <dt className="font-medium">Language</dt>
            <dd className="mt-1 text-neutral-600">{country.language}</dd>
          </div>
          <div>
            <dt className="font-medium">Best season</dt>
            <dd className="mt-1 text-neutral-600">{country.best_season}</dd>
          </div>
        </dl>
      </section>

      <section className="mt-10 grid gap-4 md:grid-cols-2">
        <div className="border border-neutral-200 p-5">
          <h2 className="text-xl font-semibold">Visa note</h2>
          <p className="mt-2 text-sm leading-6 text-neutral-600">
            {country.visa_note}
          </p>
        </div>
        <div className="border border-neutral-200 p-5">
          <h2 className="text-xl font-semibold">Safety note</h2>
          <p className="mt-2 text-sm leading-6 text-neutral-600">
            {country.safety_note}
          </p>
        </div>
      </section>

      <section className="mt-12">
        <SectionHeading
          title={`Explore ${country.name} by ${getRegionPluralLabel(country.name)}`}
          eyebrow="Regions"
          description={`${country.name} has travel regions for temples, coast, city life, food, nature, and local routes.`}
        />
        <RegionMap
          countrySlug={country.slug}
          regions={regions}
          cities={cities}
          places={places}
        />
        <div className="mt-4">
          <ButtonLink href={`/country/${country.slug}/regions`} variant="secondary">
            View all {getRegionPluralLabel(country.name)}
          </ButtonLink>
        </div>
      </section>

      <section className="mt-12">
        <AppMap places={places} cities={cities} title={`${country.name} map`} />
      </section>

      <section className="mt-12">
        <SectionHeading title="Top cities" eyebrow="Cities" />
        <div className="grid gap-4 md:grid-cols-2">
          {cities.map((city) => (
            <CityCard key={city.id} city={city} country={country} />
          ))}
        </div>
      </section>

      <section className="mt-12">
        <SectionHeading title="Top places" eyebrow="Places" />
        <div className="grid gap-4 md:grid-cols-3">
          {places.map((place) => (
            <PlaceCard key={place.id} place={place} />
          ))}
        </div>
      </section>

      <section className="mt-12 grid gap-8 lg:grid-cols-[1fr_22rem]">
        <div>
          <SectionHeading title="Itinerary templates" eyebrow="Schedules" />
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
                <p className="mt-1 text-sm leading-6 text-neutral-600">
                  {tip.tip}
                </p>
              </li>
            ))}
          </ul>
        </aside>
      </section>

      <section className="mt-12">
        <SectionHeading title="Recommendations" eyebrow="Ranked lists" />
        <RecommendationList recommendations={recommendations.slice(0, 4)} />
      </section>
    </main>
  );
}
