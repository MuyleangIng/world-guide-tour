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

  const markers = places
    .filter((place) => (country ? place.country_id === country.id : true))
    .filter((place) => (region ? place.region_id === region.id : true))
    .filter((place) => (city ? place.city_id === city.id : true))
    .filter(
      (place) =>
        typeof place.latitude === "number" && typeof place.longitude === "number"
    )
    .map((place) => ({
      id: place.id,
      name: place.name,
      slug: place.slug,
      category: place.category,
      latitude: place.latitude,
      longitude: place.longitude,
      rating: place.rating,
      opening_hours: place.opening_hours,
      ticket_price: place.ticket_price
    }));

  return NextResponse.json({ markers });
}
