import type { Metadata } from "next";
import { notFound } from "next/navigation";
import { RegionMap } from "@/components/region/RegionMap";
import { SectionHeading } from "@/components/ui/Card";
import {
  getCitiesByCountry,
  getCountryBySlug,
  getPlacesByCountry,
  getRegionsByCountry
} from "@/lib/db";
import { getRegionPluralLabel } from "@/lib/region-label";

export async function generateMetadata({
  params
}: {
  params: Promise<{ countrySlug: string }>;
}): Promise<Metadata> {
  const { countrySlug } = await params;
  const country = await getCountryBySlug(countrySlug);
  return {
    title: country
      ? `${country.name} ${getRegionPluralLabel(country.name)}`
      : "Country Regions"
  };
}

export default async function CountryRegionsPage({
  params
}: {
  params: Promise<{ countrySlug: string }>;
}) {
  const { countrySlug } = await params;
  const country = await getCountryBySlug(countrySlug);
  if (!country) {
    notFound();
  }

  const [regions, cities, places] = await Promise.all([
    getRegionsByCountry(country.id),
    getCitiesByCountry(country.id),
    getPlacesByCountry(country.id)
  ]);

  return (
    <main className="mx-auto max-w-6xl px-4 py-10">
      <SectionHeading
        eyebrow={country.name}
        title={`${getRegionPluralLabel(country.name)} travel guide`}
        description={`Browse ${country.name} by ${getRegionPluralLabel(
          country.name
        ).toLowerCase()}, cities, and tourist places.`}
      />
      <RegionMap
        countrySlug={country.slug}
        regions={regions}
        cities={cities}
        places={places}
      />
    </main>
  );
}
