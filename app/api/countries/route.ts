import { NextRequest, NextResponse } from "next/server";
import { getCities, getCountries, getPlaces } from "@/lib/db";
import { addCountryCounts } from "@/lib/map-data";

export async function GET(request: NextRequest) {
  const query = (request.nextUrl.searchParams.get("search") ?? "")
    .trim()
    .toLowerCase();
  const [countries, cities, places] = await Promise.all([
    getCountries(),
    getCities(),
    getPlaces()
  ]);
  const countriesWithCounts = addCountryCounts(countries, cities, places);
  const items = query
    ? countriesWithCounts.filter((country) =>
        [country.name, country.capital, country.short_description]
          .join(" ")
          .toLowerCase()
          .includes(query)
      )
    : countriesWithCounts;

  return NextResponse.json({ countries: items });
}
