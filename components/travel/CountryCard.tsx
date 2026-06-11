import Link from "next/link";
import { displayFlagEmoji } from "@/lib/map-data";
import type { Country } from "@/lib/types";

export function CountryCard({ country }: { country: Country }) {
  return (
    <Link
      href={`/country/${country.slug}`}
      className="block border border-neutral-200 bg-white p-5 hover:border-black"
    >
      <div className="text-sm font-semibold text-neutral-500">
        {displayFlagEmoji(country) || "Country"}
      </div>
      <h3 className="mt-3 text-xl font-semibold">{country.name}</h3>
      <p className="mt-2 line-clamp-3 text-sm leading-6 text-neutral-600">
        {country.short_description}
      </p>
      <dl className="mt-4 grid grid-cols-2 gap-3 text-xs text-neutral-600">
        <div>
          <dt className="font-medium text-black">Capital</dt>
          <dd>{country.capital || "Not set"}</dd>
        </div>
        <div>
          <dt className="font-medium text-black">Season</dt>
          <dd>{country.best_season || "Anytime"}</dd>
        </div>
      </dl>
    </Link>
  );
}
