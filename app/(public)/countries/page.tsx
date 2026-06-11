import type { Metadata } from "next";
import Link from "next/link";
import { SearchBar } from "@/components/layout/SearchBar";
import { WorldMap } from "@/components/map/WorldMap";
import { EmptyState } from "@/components/ui/EmptyState";
import { SectionHeading } from "@/components/ui/Card";
import { CountryCard } from "@/components/travel/CountryCard";
import { getCities, getCountries, getPlaces } from "@/lib/db";
import { buildMapCountries } from "@/lib/map-data";

export const metadata: Metadata = {
  title: "Countries",
  description: "Browse country guides, cities, tourist places, and travel tips."
};

export default async function CountriesPage({
  searchParams
}: {
  searchParams: Promise<{ q?: string }>;
}) {
  const { q = "" } = await searchParams;
  const query = q.trim().toLowerCase();
  const [countries, cities, places] = await Promise.all([
    getCountries(),
    getCities(),
    getPlaces()
  ]);
  const mapCountries = buildMapCountries(countries, cities, places);

  const filteredCountries = query
    ? countries.filter((country) =>
        [country.name, country.capital, country.short_description]
          .join(" ")
          .toLowerCase()
          .includes(query)
      )
    : countries;

  const matchingCities = query
    ? cities.filter((city) =>
        [city.name, city.short_description, city.best_for]
          .join(" ")
          .toLowerCase()
          .includes(query)
      )
    : [];

  const matchingPlaces = query
    ? places.filter((place) =>
        [place.name, place.category, place.short_description]
          .join(" ")
          .toLowerCase()
          .includes(query)
      )
    : [];

  return (
    <main className="mx-auto max-w-6xl px-4 py-10">
      <div className="max-w-3xl">
        <p className="text-xs font-semibold uppercase tracking-wide text-neutral-500">
          Browse
        </p>
        <h1 className="mt-2 text-4xl font-semibold">All countries</h1>
        <p className="mt-3 text-neutral-600">
          Search countries, cities, places, and travel recommendation content.
        </p>
        <div className="mt-6">
          <SearchBar initialQuery={q} />
        </div>
      </div>

      <section className="mt-10">
        <SectionHeading
          eyebrow="World travel map"
          title="Browse available country guides"
          description="The first guide set starts with Cambodia, South Korea, and Japan."
        />
        <WorldMap countries={mapCountries} />
      </section>

      <section className="mt-10">
        {filteredCountries.length ? (
          <div className="grid gap-4 md:grid-cols-3">
            {filteredCountries.map((country) => (
              <CountryCard key={country.id} country={country} />
            ))}
          </div>
        ) : (
          <EmptyState
            title="No countries found"
            description="Try a city, place, or broader country search."
          />
        )}
      </section>

      {query ? (
        <section className="mt-10 grid gap-6 md:grid-cols-2">
          <div>
            <h2 className="text-xl font-semibold">Matching cities</h2>
            <ul className="mt-4 grid gap-3">
              {matchingCities.map((city) => {
                const country = countries.find(
                  (item) => item.id === city.country_id
                );
                return (
                  <li key={city.id} className="border border-neutral-200 p-4">
                    <Link
                      href={
                        country
                          ? `/country/${country.slug}/${city.slug}`
                          : "/countries"
                      }
                      className="font-medium underline underline-offset-4"
                    >
                      {city.name}
                    </Link>
                    <p className="mt-1 text-sm text-neutral-600">
                      {city.short_description}
                    </p>
                  </li>
                );
              })}
            </ul>
          </div>
          <div>
            <h2 className="text-xl font-semibold">Matching places</h2>
            <ul className="mt-4 grid gap-3">
              {matchingPlaces.map((place) => (
                <li key={place.id} className="border border-neutral-200 p-4">
                  <Link
                    href={`/place/${place.slug}`}
                    className="font-medium underline underline-offset-4"
                  >
                    {place.name}
                  </Link>
                  <p className="mt-1 text-sm text-neutral-600">
                    {place.short_description}
                  </p>
                </li>
              ))}
            </ul>
          </div>
        </section>
      ) : null}
    </main>
  );
}
