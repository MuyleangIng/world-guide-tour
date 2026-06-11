import Link from "next/link";
import type { MapCountry } from "@/lib/map-data";

export function CountryMapCard({ country }: { country: MapCountry }) {
  return (
    <article className="border border-neutral-200 bg-white p-4">
      <div className="flex items-start justify-between gap-3">
        <div>
          <p className="text-xs font-semibold uppercase tracking-wide text-neutral-500">
            {country.flagEmoji || country.code || "Guide"}
          </p>
          <h3 className="mt-1 text-base font-semibold">{country.name}</h3>
        </div>
        <Link
          href={`/country/${country.slug}`}
          className="shrink-0 border border-black px-3 py-1.5 text-xs font-medium hover:bg-black hover:text-white"
        >
          Open guide
        </Link>
      </div>
      <dl className="mt-4 grid grid-cols-3 gap-3 text-xs text-neutral-600">
        <div>
          <dt className="font-medium text-black">Capital</dt>
          <dd>{country.capital || "Set soon"}</dd>
        </div>
        <div>
          <dt className="font-medium text-black">Cities</dt>
          <dd>{country.cityCount}</dd>
        </div>
        <div>
          <dt className="font-medium text-black">Places</dt>
          <dd>{country.placeCount}</dd>
        </div>
      </dl>
    </article>
  );
}
