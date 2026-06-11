"use client";

import dynamic from "next/dynamic";
import type { City, Place } from "@/lib/types";
import { getMapProvider } from "@/lib/maps/config";
import { toMapPoints } from "@/components/maps/types";

const GoogleMapView = dynamic(
  () => import("./GoogleMapView").then((module) => module.GoogleMapView),
  {
    ssr: false,
    loading: () => (
      <div className="h-[420px] w-full border border-neutral-200 bg-neutral-50" />
    )
  }
);

const LeafletMapView = dynamic(
  () => import("./LeafletMapView").then((module) => module.LeafletMapView),
  {
    ssr: false,
    loading: () => (
      <div className="h-[420px] w-full border border-neutral-200 bg-neutral-50" />
    )
  }
);

export function AppMap({
  places,
  cities = [],
  title = "Travel map",
  zoom
}: {
  places: Place[];
  cities?: City[];
  title?: string;
  zoom?: number;
}) {
  const points = toMapPoints({ places, cities });

  if (points.length === 0) {
    return (
      <section className="border border-neutral-200 bg-white">
        <div className="border-b border-neutral-200 px-4 py-3">
          <h2 className="text-sm font-semibold">{title}</h2>
        </div>
        <div className="flex h-[420px] items-center justify-center p-6 text-center text-sm leading-6 text-neutral-500">
          Map data is coming soon.
          <br />
          Add coordinates in admin to show places on the map.
        </div>
      </section>
    );
  }

  const provider = getMapProvider();
  const View = provider === "google" ? GoogleMapView : LeafletMapView;

  return (
    <section className="overflow-hidden border border-neutral-200 bg-white">
      <div className="flex items-center justify-between border-b border-neutral-200 px-4 py-3">
        <h2 className="text-sm font-semibold">{title}</h2>
        <p className="text-xs text-neutral-500">
          {provider === "google" ? "Google Maps" : "OpenStreetMap"}
        </p>
      </div>
      <View points={points} zoom={zoom} title={title} />
    </section>
  );
}

