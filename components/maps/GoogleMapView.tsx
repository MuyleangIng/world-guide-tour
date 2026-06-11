"use client";

import { useEffect, useMemo, useRef, useState } from "react";
import { PlaceMarkerPreview } from "@/components/maps/PlaceMarkerPreview";
import type { MapPoint, MapViewProps } from "@/components/maps/types";
import { getGoogleMapsApiKey } from "@/lib/maps/config";

declare global {
  interface Window {
    google?: {
      maps?: {
        Map: new (element: HTMLElement, options: Record<string, unknown>) => unknown;
        Marker: new (options: Record<string, unknown>) => {
          addListener: (eventName: string, handler: () => void) => void;
          setMap: (map: unknown | null) => void;
        };
        LatLngBounds: new () => {
          extend: (point: { lat: number; lng: number }) => void;
        };
      };
    };
  }
}

let googleMapsScriptPromise: Promise<void> | null = null;

function loadGoogleMaps(apiKey: string) {
  if (window.google?.maps) {
    return Promise.resolve();
  }

  if (!googleMapsScriptPromise) {
    googleMapsScriptPromise = new Promise((resolve, reject) => {
      const existingScript = document.querySelector<HTMLScriptElement>(
        "script[data-worldtrip-google-maps]"
      );

      if (existingScript) {
        existingScript.addEventListener("load", () => resolve(), { once: true });
        existingScript.addEventListener("error", () => reject(), { once: true });
        return;
      }

      const script = document.createElement("script");
      const params = new URLSearchParams({
        key: apiKey,
        v: "weekly"
      });
      script.src = `https://maps.googleapis.com/maps/api/js?${params.toString()}`;
      script.async = true;
      script.defer = true;
      script.dataset.worldtripGoogleMaps = "true";
      script.addEventListener("load", () => resolve(), { once: true });
      script.addEventListener("error", () => reject(), { once: true });
      document.head.appendChild(script);
    });
  }

  return googleMapsScriptPromise;
}

function getDefaultCenter(points: MapPoint[]) {
  if (points.length === 0) {
    return { lat: 12.5657, lng: 104.991 };
  }

  return {
    lat: points.reduce((sum, point) => sum + point.latitude, 0) / points.length,
    lng: points.reduce((sum, point) => sum + point.longitude, 0) / points.length
  };
}

export function GoogleMapView({ points, center, zoom = 6 }: MapViewProps) {
  const apiKey = getGoogleMapsApiKey();
  const mapRef = useRef<HTMLDivElement>(null);
  const markersRef = useRef<Array<{ setMap: (map: unknown | null) => void }>>([]);
  const [selectedId, setSelectedId] = useState(points[0]?.id ?? "");
  const [hasLoadError, setHasLoadError] = useState(false);
  const selected = points.find((point) => point.id === selectedId) || points[0];
  const mapCenter = useMemo(() => center || getDefaultCenter(points), [center, points]);

  useEffect(() => {
    const host = mapRef.current;
    if (!host || !apiKey) {
      return;
    }

    let isMounted = true;

    loadGoogleMaps(apiKey)
      .then(() => {
        if (!isMounted || !host || !window.google?.maps) {
          return;
        }

        markersRef.current.forEach((marker) => marker.setMap(null));
        markersRef.current = [];

        const map = new window.google.maps.Map(host, {
          center: mapCenter,
          zoom,
          gestureHandling: "greedy",
          mapTypeControl: false,
          streetViewControl: false,
          fullscreenControl: true
        });

        const bounds = new window.google.maps.LatLngBounds();
        for (const point of points) {
          const position = { lat: point.latitude, lng: point.longitude };
          bounds.extend(position);
          const marker = new window.google.maps.Marker({
            map,
            position,
            title: point.name
          });
          marker.addListener("click", () => setSelectedId(point.id));
          markersRef.current.push(marker);
        }
      })
      .catch(() => {
        if (isMounted) {
          setHasLoadError(true);
        }
      });

    return () => {
      isMounted = false;
      markersRef.current.forEach((marker) => marker.setMap(null));
      markersRef.current = [];
    };
  }, [apiKey, mapCenter, points, zoom]);

  if (!apiKey || hasLoadError) {
    return (
      <div className="flex h-[420px] items-center justify-center border border-neutral-200 bg-white p-6 text-center text-sm text-neutral-500">
        Map data is coming soon.
        <br />
        Add coordinates in admin to show places on the map.
      </div>
    );
  }

  return (
    <div className="grid gap-4 lg:grid-cols-[minmax(0,1fr)_20rem]">
      <div ref={mapRef} className="h-[420px] w-full bg-neutral-100" />
      <aside>{selected ? <PlaceMarkerPreview point={selected} /> : null}</aside>
    </div>
  );
}

