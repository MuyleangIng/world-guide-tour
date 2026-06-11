import Link from "next/link";
import type { City, Country } from "@/lib/types";

export function CityCard({
  city,
  country
}: {
  city: City;
  country: Country;
}) {
  return (
    <Link
      href={`/country/${country.slug}/${city.slug}`}
      className="block border border-neutral-200 bg-white p-5 hover:border-black"
    >
      <h3 className="text-lg font-semibold">{city.name}</h3>
      <p className="mt-2 text-sm leading-6 text-neutral-600">
        {city.short_description}
      </p>
      <p className="mt-4 text-xs font-medium uppercase tracking-wide text-neutral-500">
        Best for {city.best_for || "travel"}
      </p>
    </Link>
  );
}
