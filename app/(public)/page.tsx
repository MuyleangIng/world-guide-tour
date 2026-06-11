import { SearchBar } from "@/components/layout/SearchBar";
import { GlobeHero } from "@/components/globe/GlobeHero";
import { WorldMap } from "@/components/map/WorldMap";
import { ButtonLink } from "@/components/ui/Button";
import { SectionHeading } from "@/components/ui/Card";
import { CountryCard } from "@/components/travel/CountryCard";
import { PlaceCard } from "@/components/travel/PlaceCard";
import {
  getCities,
  getCountries,
  getPlaces
} from "@/lib/db";
import { buildMapCountries } from "@/lib/map-data";

export default async function HomePage() {
  const [countries, cities, places] = await Promise.all([
    getCountries(),
    getCities(),
    getPlaces()
  ]);
  const mapCountries = buildMapCountries(countries, cities, places);

  return (
    <main>
      <section className="mx-auto max-w-6xl px-4 py-14 sm:py-20">
        <div className="grid items-center gap-10 lg:grid-cols-[minmax(0,1fr)_26rem]">
          <div>
            <p className="text-sm font-semibold uppercase tracking-wide text-neutral-500">
              WorldTrip Guide
            </p>
            <h1 className="mt-4 text-4xl font-semibold tracking-normal sm:text-6xl">
              Explore Every Country in the World
            </h1>
            <p className="mt-5 max-w-2xl text-lg leading-8 text-neutral-600">
              Find tourist places, local time, maps, and simple travel schedules.
            </p>
            <div className="mt-8">
              <SearchBar />
            </div>
            <div className="mt-6 flex flex-wrap gap-3">
              <ButtonLink className="bg-black-600 text-white hover:bg-black-700" href="/planner">
                 <span className="font-semibold text-white">Start Planning</span>
              </ButtonLink>
              <ButtonLink href="/countries" variant="secondary">
                Browse Countries
              </ButtonLink>
            </div>
          </div>
          <GlobeHero />
        </div>
      </section>

      <section className="border-t border-neutral-200">
        <div className="mx-auto max-w-6xl px-4 py-12">
          <SectionHeading
            eyebrow="Popular countries"
            title="Start with practical first routes"
            description="Seeded guides are ready for Cambodia, South Korea, and Japan."
          />
          <div className="grid gap-4 md:grid-cols-3">
            {countries.slice(0, 3).map((country) => (
              <CountryCard key={country.id} country={country} />
            ))}
          </div>
        </div>
      </section>

      <section className="border-t border-neutral-200">
        <div className="mx-auto max-w-6xl px-4 py-12">
          <SectionHeading
            eyebrow="Explore by map"
            title="World guide map"
            description="Cambodia, South Korea, and Japan are live, with more destinations staged for future coverage."
          />
          <WorldMap countries={mapCountries} />
        </div>
      </section>

      <section className="border-t border-neutral-200">
        <div className="mx-auto max-w-6xl px-4 py-12">
          <SectionHeading
            eyebrow="Top tourist places"
            title="Places with simple visit details"
            description="Open hours, ticket notes, duration, map links, and best visit timing."
          />
          <div className="grid gap-4 md:grid-cols-3">
            {places.slice(0, 6).map((place) => (
              <PlaceCard key={place.id} place={place} />
            ))}
          </div>
        </div>
      </section>

      <section className="border-t border-neutral-200">
        <div className="mx-auto flex max-w-6xl flex-col gap-4 px-4 py-12 sm:flex-row sm:items-center sm:justify-between">
          <div>
            <p className="text-xs font-semibold uppercase tracking-wide text-neutral-500">
              Trip planner
            </p>
            <h2 className="mt-2 text-3xl font-semibold">
              Plan Your Trip
            </h2>
            <p className="mt-2 text-sm leading-6 text-neutral-600">
              Build a simple day-by-day schedule from mapped places and guide data.
            </p>
          </div>
          <ButtonLink className="bg-black-600 text-white hover:bg-black-700" href="/planner">
                 <span className="font-semibold text-white">Open Planner</span>
              </ButtonLink>
          {/* <ButtonLink href="/planner">Open Planner</ButtonLink> */}
        </div>
      </section>
    </main>
  );
}
