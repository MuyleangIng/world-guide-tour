import type { Metadata } from "next";
import { notFound } from "next/navigation";
import { ButtonLink } from "@/components/ui/Button";
import { AppMap } from "@/components/maps/AppMap";
import { SectionHeading } from "@/components/ui/Card";
import { ItineraryCard } from "@/components/travel/ItineraryCard";
import { LocalTime } from "@/components/travel/LocalTime";
import { PlaceCard } from "@/components/travel/PlaceCard";
import {
  getCitiesByCountry,
  getCityBySlug,
  getCountries,
  getCountryBySlug,
  getPlacesByCity,
  getTemplatesForCity
} from "@/lib/db";
import { mapLink } from "@/lib/time";

export async function generateStaticParams() {
  const countries = await getCountries();
  const params = await Promise.all(
    countries.map(async (country) => {
      const cities = await getCitiesByCountry(country.id);
      return cities.map((city) => ({
        countrySlug: country.slug,
        citySlug: city.slug
      }));
    })
  );

  return params.flat();
}

export async function generateMetadata({
  params
}: {
  params: Promise<{ countrySlug: string; citySlug: string }>;
}): Promise<Metadata> {
  const { citySlug } = await params;
  const city = await getCityBySlug(citySlug);

  return {
    title: city ? `${city.name} Travel Guide` : "City Travel Guide",
    description: city?.short_description
  };
}

export default async function CityDetailPage({
  params
}: {
  params: Promise<{ countrySlug: string; citySlug: string }>;
}) {
  const { countrySlug, citySlug } = await params;
  const [country, city] = await Promise.all([
    getCountryBySlug(countrySlug),
    getCityBySlug(citySlug)
  ]);

  if (!country || !city || city.country_id !== country.id) {
    notFound();
  }

  const [places, templates] = await Promise.all([
    getPlacesByCity(city.id),
    getTemplatesForCity(city.id)
  ]);

  return (
    <main className="mx-auto max-w-6xl px-4 py-10">
      <section className="grid gap-8 lg:grid-cols-[1fr_20rem]">
        <div>
          <p className="text-sm font-semibold text-neutral-500">
            {country.name}
          </p>
          <h1 className="mt-3 text-5xl font-semibold">{city.name}</h1>
          <p className="mt-5 max-w-3xl text-lg leading-8 text-neutral-600">
            {city.short_description}
          </p>
          <div className="mt-6 flex flex-wrap gap-3">
            <ButtonLink href={`/planner?country=${country.slug}&city=${city.slug}`}>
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
            <dt className="font-medium">Coordinates</dt>
            <dd className="mt-1 text-neutral-600">
              {city.latitude}, {city.longitude}
            </dd>
          </div>
          <div>
            <dt className="font-medium">Best for</dt>
            <dd className="mt-1 text-neutral-600">{city.best_for}</dd>
          </div>
        </dl>
      </section>

      <section className="mt-12">
        <SectionHeading title="Top places" eyebrow="Tourist places" />
        <div className="mb-6">
          <AppMap places={places} cities={[city]} title={`${city.name} map`} />
        </div>
        <div className="grid gap-4 md:grid-cols-3">
          {places.map((place) => (
            <PlaceCard key={place.id} place={place} />
          ))}
        </div>
      </section>

      <section className="mt-12">
        <SectionHeading title="Related itinerary templates" eyebrow="Planner" />
        <div className="grid gap-4 md:grid-cols-2">
          {templates.map((template) => (
            <ItineraryCard key={template.id} template={template} />
          ))}
        </div>
      </section>
    </main>
  );
}
