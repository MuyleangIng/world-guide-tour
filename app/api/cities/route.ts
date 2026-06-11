import { NextRequest, NextResponse } from "next/server";
import { getCities, getCountries } from "@/lib/db";

export async function GET(request: NextRequest) {
  const countryParam = request.nextUrl.searchParams.get("country");
  const [countries, cities] = await Promise.all([getCountries(), getCities()]);
  const country = countries.find(
    (item) => item.slug === countryParam || item.id === countryParam
  );
  const items = country
    ? cities.filter((city) => city.country_id === country.id)
    : cities;

  return NextResponse.json({ cities: items });
}
