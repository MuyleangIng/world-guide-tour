import type { City, Country, Place } from "@/lib/types";

export type MapCountry = {
  id: string;
  name: string;
  slug: string;
  code?: string | null;
  flagEmoji?: string | null;
  capital?: string | null;
  cityCount: number;
  placeCount: number;
};

function countryCodeToFlagEmoji(code?: string | null) {
  if (!code || !/^[a-z]{2}$/i.test(code)) {
    return undefined;
  }

  return code
    .toUpperCase()
    .split("")
    .map((char) => String.fromCodePoint(127397 + char.charCodeAt(0)))
    .join("");
}

export function displayFlagEmoji(country: Pick<Country, "code" | "flag_emoji">) {
  if (country.flag_emoji && country.flag_emoji.length > 2) {
    return country.flag_emoji;
  }

  return countryCodeToFlagEmoji(country.code) || country.flag_emoji || country.code;
}

export function buildMapCountries(
  countries: Country[],
  cities: City[],
  places: Place[]
): MapCountry[] {
  const cityCounts = new Map<string, number>();
  const placeCounts = new Map<string, number>();

  for (const city of cities) {
    cityCounts.set(city.country_id, (cityCounts.get(city.country_id) ?? 0) + 1);
  }

  for (const place of places) {
    placeCounts.set(
      place.country_id,
      (placeCounts.get(place.country_id) ?? 0) + 1
    );
  }

  return countries.map((country) => ({
    id: country.id,
    name: country.name,
    slug: country.slug,
    code: country.code ?? null,
    flagEmoji: displayFlagEmoji(country),
    capital: country.capital ?? null,
    cityCount: cityCounts.get(country.id) ?? 0,
    placeCount: placeCounts.get(country.id) ?? 0
  }));
}

export function addCountryCounts(
  countries: Country[],
  cities: City[],
  places: Place[]
) {
  const mapCountries = buildMapCountries(countries, cities, places);
  const countsByCountryId = new Map(
    mapCountries.map((country) => [
      country.id,
      {
        city_count: country.cityCount,
        place_count: country.placeCount
      }
    ])
  );

  return countries.map((country) => ({
    ...country,
    city_count: countsByCountryId.get(country.id)?.city_count ?? 0,
    place_count: countsByCountryId.get(country.id)?.place_count ?? 0
  }));
}
