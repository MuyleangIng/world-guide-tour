import {
  getCities,
  getCountries,
  getPlaces,
  getRecommendations,
  getRegions
} from "@/lib/db";
import type { SearchResult } from "@/lib/types";

function includes(value: string | null | undefined, query: string) {
  return (value ?? "").toLowerCase().includes(query.toLowerCase());
}

export async function searchAll(query: string): Promise<SearchResult[]> {
  const trimmed = query.trim();
  if (!trimmed) {
    return [];
  }

  const [countries, regions, cities, places, recommendations] = await Promise.all([
    getCountries(),
    getRegions(),
    getCities(),
    getPlaces(),
    getRecommendations()
  ]);

  const countryResults: SearchResult[] = countries
    .filter(
      (country) =>
        includes(country.name, trimmed) ||
        includes(country.short_description, trimmed)
    )
    .map((country) => ({
      title: country.name,
      type: "country",
      href: `/country/${country.slug}`,
      summary: country.short_description
    }));

  const regionResults: SearchResult[] = regions
    .filter(
      (region) =>
        includes(region.name, trimmed) ||
        includes(region.local_name, trimmed) ||
        includes(region.short_description, trimmed)
    )
    .map((region) => {
      const country = countries.find((item) => item.id === region.country_id);
      return {
        title: region.name,
        type: "region",
        href: country
          ? `/country/${country.slug}/region/${region.slug}`
          : `/countries?q=${region.slug}`,
        summary: region.short_description
      };
    });

  const cityResults: SearchResult[] = cities
    .filter(
      (city) =>
        includes(city.name, trimmed) || includes(city.short_description, trimmed)
    )
    .map((city) => {
      const country = countries.find((item) => item.id === city.country_id);
      const region = regions.find((item) => item.id === city.region_id);
      return {
        title: city.name,
        type: "city",
        href: country && region
          ? `/country/${country.slug}/region/${region.slug}/${city.slug}`
          : country
          ? `/country/${country.slug}/${city.slug}`
          : `/countries?q=${city.slug}`,
        summary: city.short_description
      };
    });

  const placeResults: SearchResult[] = places
    .filter(
      (place) =>
        includes(place.name, trimmed) ||
        includes(place.category, trimmed) ||
        includes(place.short_description, trimmed)
    )
    .map((place) => ({
      title: place.name,
      type: "place",
      href: `/place/${place.slug}`,
      summary: place.short_description
    }));

  const recommendationResults: SearchResult[] = recommendations
    .filter(
      (recommendation) =>
        includes(recommendation.title, trimmed) ||
        includes(recommendation.summary, trimmed) ||
        includes(recommendation.type, trimmed)
    )
    .map((recommendation) => ({
      title: recommendation.title,
      type: "recommendation",
      href: "/recommendations",
      summary: recommendation.summary
    }));

  return [
    ...countryResults,
    ...regionResults,
    ...cityResults,
    ...placeResults,
    ...recommendationResults
  ].slice(0, 20);
}
