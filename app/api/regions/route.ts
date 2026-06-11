import { NextRequest, NextResponse } from "next/server";
import { getCountries, getRegions } from "@/lib/db";

export async function GET(request: NextRequest) {
  const countryParam = request.nextUrl.searchParams.get("country");
  const [countries, regions] = await Promise.all([getCountries(), getRegions()]);
  const country = countries.find(
    (item) => item.slug === countryParam || item.id === countryParam
  );

  return NextResponse.json({
    regions: country
      ? regions.filter((region) => region.country_id === country.id)
      : regions
  });
}
