import type { Metadata } from "next";
import { notFound } from "next/navigation";
import { ButtonLink } from "@/components/ui/Button";
import { PlaceMap } from "@/components/maps/PlaceMap";
import { FavoriteButton } from "@/components/favorites/FavoriteButton";
import { PlaceCard } from "@/components/travel/PlaceCard";
import { getGoogleMapsSearchUrl } from "@/lib/maps/google";
import {
  getCities,
  getCountries,
  getPlaceBySlug,
  getPlaces,
  getPlacesByCity
} from "@/lib/db";

export async function generateStaticParams() {
  const places = await getPlaces();
  return places.map((place) => ({ placeSlug: place.slug }));
}

export async function generateMetadata({
  params
}: {
  params: Promise<{ placeSlug: string }>;
}): Promise<Metadata> {
  const { placeSlug } = await params;
  const place = await getPlaceBySlug(placeSlug);

  return {
    title: place ? `${place.name} Guide` : "Place Guide",
    description: place?.short_description
  };
}

export default async function PlaceDetailPage({
  params
}: {
  params: Promise<{ placeSlug: string }>;
}) {
  const { placeSlug } = await params;
  const place = await getPlaceBySlug(placeSlug);

  if (!place) {
    notFound();
  }

  const [countries, cities, nearby] = await Promise.all([
    getCountries(),
    getCities(),
    place.city_id ? getPlacesByCity(place.city_id) : getPlaces()
  ]);
  const country = countries.find((item) => item.id === place.country_id);
  const city = cities.find((item) => item.id === place.city_id);
  const relatedPlaces = nearby
    .filter((item) => item.id !== place.id)
    .slice(0, 3);

  return (
    <main className="mx-auto max-w-6xl px-4 py-10">
      <section className="grid gap-8 lg:grid-cols-[1fr_22rem]">
        <div>
          <p className="text-sm font-semibold uppercase tracking-wide text-neutral-500">
            {place.category}
          </p>
          <h1 className="mt-3 text-5xl font-semibold">{place.name}</h1>
          <p className="mt-5 max-w-3xl text-lg leading-8 text-neutral-600">
            {place.short_description}
          </p>
          <div className="mt-6 flex flex-wrap gap-3">
            <FavoriteButton placeId={place.id} />
            <a
              href={getGoogleMapsSearchUrl(place)}
              target="_blank"
              className="inline-flex min-h-11 items-center justify-center border border-black bg-white px-4 py-2 text-sm font-medium text-black transition hover:bg-neutral-100"
            >
              Open in Google Maps
            </a>
            {country ? (
              <ButtonLink href={`/country/${country.slug}`} variant="secondary">
                {country.name}
              </ButtonLink>
            ) : null}
          </div>
        </div>
        <div className="overflow-hidden border border-neutral-200 bg-neutral-100">
          {place.image_url ? (
            // eslint-disable-next-line @next/next/no-img-element
            <img
              src={place.image_url}
              alt={place.name}
              className="aspect-[4/3] h-full w-full object-cover grayscale"
            />
          ) : (
            <div className="flex aspect-[4/3] items-center justify-center text-sm text-neutral-500">
              Image placeholder
            </div>
          )}
        </div>
      </section>

      <section className="mt-10 grid gap-4 md:grid-cols-2 lg:grid-cols-4">
        {[
          ["City", city?.name || "Not set"],
          ["Address", place.address || "Not set"],
          ["Opening hours", place.opening_hours || "Confirm locally"],
          ["Ticket price", place.ticket_price || "Confirm locally"],
          ["Duration", place.estimated_duration || "Flexible"],
          ["Best time", place.best_time_to_visit || "Anytime"],
          ["Latitude", String(place.latitude ?? "")],
          ["Longitude", String(place.longitude ?? "")]
        ].map(([label, value]) => (
          <dl key={label} className="border border-neutral-200 p-4 text-sm">
            <dt className="font-medium">{label}</dt>
            <dd className="mt-2 text-neutral-600">{value}</dd>
          </dl>
        ))}
      </section>

      <section className="mt-12">
        <PlaceMap place={place} />
      </section>

      <section className="mt-12">
        <h2 className="text-2xl font-semibold">Nearby places</h2>
        <div className="mt-5 grid gap-4 md:grid-cols-3">
          {relatedPlaces.map((item) => (
            <PlaceCard key={item.id} place={item} />
          ))}
        </div>
      </section>
    </main>
  );
}
