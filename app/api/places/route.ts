import { NextRequest, NextResponse } from "next/server";
import { getCities, getCountries, getPlaces, getRegions } from "@/lib/db";

export async function GET(request: NextRequest) {
  const countryParam = request.nextUrl.searchParams.get("country");
  const regionParam = request.nextUrl.searchParams.get("region");
  const cityParam = request.nextUrl.searchParams.get("city");
  const [countries, regions, cities, places] = await Promise.all([
    getCountries(),
    getRegions(),
    getCities(),
    getPlaces()
  ]);
  const country = countries.find(
    (item) => item.slug === countryParam || item.id === countryParam
  );
  const region = regions.find(
    (item) => item.slug === regionParam || item.id === regionParam
  );
  const city = cities.find(
    (item) => item.slug === cityParam || item.id === cityParam
  );
  let items = places;

  if (country) {
    items = items.filter((place) => place.country_id === country.id);
  }
  if (region) {
    items = items.filter((place) => place.region_id === region.id);
  }
  if (city) {
    items = items.filter((place) => place.city_id === city.id);
  }

  return NextResponse.json({ places: items });
}
