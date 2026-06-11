import Link from "next/link";
import type { Place } from "@/lib/types";

export function PlaceCard({ place }: { place: Place }) {
  return (
    <Link
      href={`/place/${place.slug}`}
      className="block overflow-hidden border border-neutral-200 bg-white hover:border-black"
    >
      <div className="aspect-[16/9] bg-neutral-100">
        {place.image_url ? (
          // eslint-disable-next-line @next/next/no-img-element
          <img
            src={place.image_url}
            alt={place.name}
            className="h-full w-full object-cover grayscale"
            loading="lazy"
          />
        ) : (
          <div className="flex h-full items-center justify-center text-sm text-neutral-500">
            Image placeholder
          </div>
        )}
      </div>
      <div className="p-5">
        <p className="text-xs font-semibold uppercase tracking-wide text-neutral-500">
          {place.category}
        </p>
        <h3 className="mt-2 text-lg font-semibold">{place.name}</h3>
        <p className="mt-2 line-clamp-3 text-sm leading-6 text-neutral-600">
          {place.short_description}
        </p>
      </div>
    </Link>
  );
}
