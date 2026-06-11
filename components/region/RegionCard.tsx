import Link from "next/link";
import type { Region } from "@/lib/types";

export function RegionCard({
  countrySlug,
  region,
  cityCount = 0,
  placeCount = 0
}: {
  countrySlug: string;
  region: Region;
  cityCount?: number;
  placeCount?: number;
}) {
  return (
    <Link
      href={`/country/${countrySlug}/region/${region.slug}`}
      className="block border border-neutral-200 bg-white p-5 hover:border-black"
    >
      <p className="text-xs font-semibold uppercase tracking-wide text-neutral-500">
        {region.type || "Region"}
      </p>
      <h3 className="mt-2 text-xl font-semibold">{region.name}</h3>
      <p className="mt-2 line-clamp-3 text-sm leading-6 text-neutral-600">
        {region.short_description || "This region guide is coming soon."}
      </p>
      <dl className="mt-4 grid grid-cols-3 gap-3 text-xs text-neutral-600">
        <div>
          <dt className="font-medium text-black">Capital</dt>
          <dd>{region.capital || "Set soon"}</dd>
        </div>
        <div>
          <dt className="font-medium text-black">Cities</dt>
          <dd>{cityCount}</dd>
        </div>
        <div>
          <dt className="font-medium text-black">Places</dt>
          <dd>{placeCount}</dd>
        </div>
      </dl>
    </Link>
  );
}
