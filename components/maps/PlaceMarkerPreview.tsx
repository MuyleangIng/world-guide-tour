"use client";

import Link from "next/link";
import { FavoriteButton } from "@/components/favorites/FavoriteButton";
import { getGoogleMapsSearchUrl } from "@/lib/maps/google";
import type { MapPoint } from "@/components/maps/types";

function detailValue(
  value: string | number | null | undefined,
  fallback: string
) {
  return value === null || value === undefined || value === ""
    ? fallback
    : String(value);
}

export function PlaceMarkerPreview({ point }: { point: MapPoint }) {
  return (
    <article className="min-w-56 max-w-72 bg-white text-sm text-black">
      <p className="text-xs font-semibold uppercase tracking-wide text-neutral-500">
        {point.category || (point.kind === "city" ? "City" : "Place")}
      </p>
      <h3 className="mt-1 text-base font-semibold">{point.name}</h3>
      <dl className="mt-3 grid gap-2 text-xs text-neutral-600">
        {point.kind === "place" ? (
          <>
            <div>
              <dt className="font-medium text-black">Rating</dt>
              <dd>{detailValue(point.rating, "No rating yet")}</dd>
            </div>
            <div>
              <dt className="font-medium text-black">Opening hours</dt>
              <dd>{detailValue(point.opening_hours, "Needs verification")}</dd>
            </div>
            <div>
              <dt className="font-medium text-black">Ticket price</dt>
              <dd>{detailValue(point.ticket_price, "Needs verification")}</dd>
            </div>
            <div>
              <dt className="font-medium text-black">Estimated duration</dt>
              <dd>{detailValue(point.estimated_duration, "Needs verification")}</dd>
            </div>
            <div>
              <dt className="font-medium text-black">Best time to visit</dt>
              <dd>{detailValue(point.best_time_to_visit, "Needs verification")}</dd>
            </div>
          </>
        ) : (
          <div>
            <dt className="font-medium text-black">Coordinates</dt>
            <dd>
              {point.latitude}, {point.longitude}
            </dd>
          </div>
        )}
      </dl>
      <div className="mt-4 flex flex-wrap gap-2">
        {point.href ? (
          <Link
            href={point.href}
            className="inline-flex min-h-10 items-center justify-center border border-black bg-black px-3 py-2 text-xs font-medium text-white"
          >
            Open place
          </Link>
        ) : null}
        <Link
          href={getGoogleMapsSearchUrl(point)}
          target="_blank"
          className="inline-flex min-h-10 items-center justify-center border border-neutral-300 px-3 py-2 text-xs font-medium"
        >
          Open in Google Maps
        </Link>
        {point.placeId ? <FavoriteButton placeId={point.placeId} /> : null}
      </div>
    </article>
  );
}

