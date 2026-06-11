import Link from "next/link";
import { FavoriteButton } from "@/components/favorites/FavoriteButton";
import { getGoogleMapsSearchUrl } from "@/lib/maps/google";
import type { Place } from "@/lib/types";

function valueOrVerify(value?: string | number | null) {
  return value === null || value === undefined || value === ""
    ? "Needs verification"
    : String(value);
}

function ratingValue(value?: number | null) {
  return value === null || value === undefined ? "No rating yet" : String(value);
}

export function PlacePreviewCard({ place }: { place: Place }) {
  return (
    <article className="border border-neutral-200 bg-white p-4">
      <p className="text-xs font-semibold uppercase tracking-wide text-neutral-500">
        {place.category}
      </p>
      <h3 className="mt-2 text-lg font-semibold">{place.name}</h3>
      <p className="mt-2 line-clamp-2 text-sm leading-6 text-neutral-600">
        {place.short_description || "Travel details are being verified."}
      </p>
      <dl className="mt-4 grid gap-2 text-xs text-neutral-600">
        <div>
          <dt className="font-medium text-black">Rating</dt>
          <dd>{ratingValue(place.rating)}</dd>
        </div>
        <div>
          <dt className="font-medium text-black">Opening hours</dt>
          <dd>{valueOrVerify(place.opening_hours)}</dd>
        </div>
        <div>
          <dt className="font-medium text-black">Ticket</dt>
          <dd>{valueOrVerify(place.ticket_price)}</dd>
        </div>
      </dl>
      <div className="mt-4 flex flex-wrap gap-2">
        <FavoriteButton placeId={place.id} />
        <Link
          href={`/place/${place.slug}`}
          className="inline-flex min-h-11 items-center justify-center border border-black bg-black px-4 py-2 text-sm font-medium text-white"
        >
          Open place
        </Link>
        <Link
          href={getGoogleMapsSearchUrl({
            name: place.name,
            latitude: place.latitude,
            longitude: place.longitude,
            google_place_id: place.google_place_id
          })}
          className="inline-flex min-h-11 items-center justify-center border border-neutral-300 px-4 py-2 text-sm font-medium"
          target="_blank"
        >
          Open in Google Maps
        </Link>
      </div>
    </article>
  );
}
