"use client";

import { useEffect, useMemo, useRef, useState } from "react";
import type {
  KeyboardEvent,
  MouseEvent,
  PointerEvent,
  TouchEvent,
  WheelEvent
} from "react";
import { useRouter } from "next/navigation";
import { geoEqualEarth, geoPath } from "d3-geo";
import { feature } from "topojson-client";
import type { Feature, FeatureCollection, Geometry } from "geojson";
import type { GeometryCollection, Topology } from "topojson-specification";
import { CountryMapCard } from "@/components/map/CountryMapCard";
import {
  MapTooltip,
  type MapTooltipState
} from "@/components/map/MapTooltip";
import { normalizeCountryName, resolveCountryName } from "@/lib/country-match";
import type { MapCountry } from "@/lib/map-data";

type CountryFeatureProperties = {
  name?: string;
  NAME?: string;
  ADMIN?: string;
};

type CountryFeature = Feature<Geometry, CountryFeatureProperties>;

type WorldTopology = Topology<{
  countries: GeometryCollection<CountryFeatureProperties>;
}>;

type MapPosition = {
  x: number;
  y: number;
  zoom: number;
};

type DragMode = "none" | "map" | "scroll";

type DragState = {
  pointerId: number;
  pointerType: string;
  originX: number;
  originY: number;
  startX: number;
  startY: number;
  mode: DragMode;
  captured: boolean;
};

type PinchState = {
  startDistance: number;
  startZoom: number;
  startCenterX: number;
  startCenterY: number;
  startMapX: number;
  startMapY: number;
};

const MAP_WIDTH = 960;
const MAP_HEIGHT = 520;
const MIN_ZOOM = 1;
const MAX_ZOOM = 6;
const GEO_URL = "/maps/world-110m.json";

function clamp(value: number, min: number, max: number) {
  return Math.min(Math.max(value, min), max);
}

function getFeatureName(geography: CountryFeature) {
  const properties = geography.properties ?? {};

  return String(
    properties.name || properties.NAME || properties.ADMIN || "Unknown country"
  );
}

function buildTransform(position: MapPosition) {
  return [
    `translate(${MAP_WIDTH / 2 + position.x} ${MAP_HEIGHT / 2 + position.y})`,
    `scale(${position.zoom})`,
    `translate(${-MAP_WIDTH / 2} ${-MAP_HEIGHT / 2})`
  ].join(" ");
}

function getTouchDistance(event: TouchEvent<SVGSVGElement>) {
  if (event.touches.length < 2) return 0;

  const first = event.touches[0];
  const second = event.touches[1];

  return Math.hypot(
    second.clientX - first.clientX,
    second.clientY - first.clientY
  );
}

function getTouchCenter(event: TouchEvent<SVGSVGElement>) {
  const first = event.touches[0];
  const second = event.touches[1];

  return {
    x: (first.clientX + second.clientX) / 2,
    y: (first.clientY + second.clientY) / 2
  };
}

function MapSkeleton() {
  return (
    <div className="absolute inset-0 z-20 flex items-center justify-center bg-sky-50">
      <div className="w-full max-w-3xl px-6">
        <div className="mb-5 flex items-center justify-between">
          <div>
            <div className="h-3 w-28 animate-pulse rounded-full bg-sky-200" />
            <div className="mt-3 h-6 w-44 animate-pulse rounded-full bg-neutral-200" />
          </div>

          <div className="flex gap-2">
            <div className="h-9 w-9 animate-pulse bg-neutral-200" />
            <div className="h-9 w-9 animate-pulse bg-neutral-200" />
            <div className="h-9 w-16 animate-pulse bg-neutral-200" />
          </div>
        </div>

        <div className="relative h-[220px] overflow-hidden rounded-2xl border border-sky-100 bg-white sm:h-[320px]">
          <div className="absolute left-[8%] top-[32%] h-10 w-24 animate-pulse rounded-full bg-sky-200/70" />
          <div className="absolute left-[22%] top-[22%] h-16 w-32 animate-pulse rounded-full bg-sky-200/70" />
          <div className="absolute left-[38%] top-[38%] h-14 w-28 animate-pulse rounded-full bg-sky-200/70" />
          <div className="absolute left-[55%] top-[25%] h-20 w-36 animate-pulse rounded-full bg-sky-200/70" />
          <div className="absolute left-[72%] top-[48%] h-12 w-24 animate-pulse rounded-full bg-sky-200/70" />
          <div className="absolute left-[48%] top-[65%] h-10 w-20 animate-pulse rounded-full bg-sky-200/70" />

          <div className="absolute inset-x-8 top-1/2 h-px bg-sky-100" />
          <div className="absolute inset-y-8 left-1/2 w-px bg-sky-100" />
          <div className="absolute inset-0 animate-pulse bg-gradient-to-r from-transparent via-white/60 to-transparent" />
        </div>

        <p className="mt-5 text-center text-sm font-medium text-neutral-500">
          Loading world map...
        </p>
      </div>
    </div>
  );
}

function CountryConfirmModal({
  country,
  onClose,
  onOpen
}: {
  country: MapCountry | null;
  onClose: () => void;
  onOpen: () => void;
}) {
  if (!country) return null;

  return (
    <div
      className="fixed inset-0 z-[100] flex items-end bg-black/40 p-3 sm:items-center sm:justify-center sm:p-4"
      role="dialog"
      aria-modal="true"
      aria-label={`${country.name} guide confirmation`}
      onClick={onClose}
    >
      <div
        className="w-full max-w-md rounded-2xl bg-white p-5 shadow-2xl sm:rounded-2xl"
        onClick={(event) => event.stopPropagation()}
      >
        <div className="flex items-start justify-between gap-4">
          <div>
            <div className="text-4xl">{country.flagEmoji || "🌍"}</div>

            <h2 className="mt-3 text-2xl font-semibold text-black">
              {country.name}
            </h2>

            <p className="mt-2 text-sm leading-6 text-neutral-600">
              {typeof country.placeCount === "number" && country.placeCount > 0
                ? `${country.placeCount} tourist places available.`
                : "Travel guide available."}
            </p>
          </div>

          <button
            type="button"
            onClick={onClose}
            className="text-2xl leading-none text-neutral-400 hover:text-black"
            aria-label="Close"
          >
            ×
          </button>
        </div>

        <div className="mt-6 grid gap-3 sm:grid-cols-2">
          <button
            type="button"
            onClick={onOpen}
            className="bg-black px-5 py-3 text-sm font-medium text-white hover:bg-neutral-800"
          >
            Open Guide
          </button>

          <button
            type="button"
            onClick={onClose}
            className="border border-neutral-300 px-5 py-3 text-sm font-medium text-black hover:border-black"
          >
            Stay on Map
          </button>
        </div>
      </div>
    </div>
  );
}

export function WorldMap({ countries }: { countries: MapCountry[] }) {
  const router = useRouter();

  const dragRef = useRef<DragState | null>(null);
  const pinchRef = useRef<PinchState | null>(null);
  const hasDraggedRef = useRef(false);
  const isPinchingRef = useRef(false);

  const [geographies, setGeographies] = useState<CountryFeature[]>([]);
  const [loadError, setLoadError] = useState(false);
  const [tooltip, setTooltip] = useState<MapTooltipState | null>(null);
  const [hoveredName, setHoveredName] = useState<string | null>(null);
  const [selectedCountry, setSelectedCountry] = useState<MapCountry | null>(
    null
  );

  const [position, setPosition] = useState<MapPosition>({
    x: 0,
    y: 0,
    zoom: 1
  });

  const isLoading = !loadError && geographies.length === 0;

  useEffect(() => {
    let isMounted = true;

    async function loadMap() {
      try {
        const response = await fetch(GEO_URL);

        if (!response.ok) {
          throw new Error(`Unable to load map: ${response.status}`);
        }

        const topology = (await response.json()) as WorldTopology;

        const collection = feature<CountryFeatureProperties>(
          topology,
          topology.objects.countries
        ) as FeatureCollection<Geometry, CountryFeatureProperties>;

        if (isMounted) {
          setGeographies(collection.features);
        }
      } catch {
        if (isMounted) {
          setLoadError(true);
        }
      }
    }

    loadMap();

    return () => {
      isMounted = false;
    };
  }, []);

  const projection = useMemo(
    () =>
      geoEqualEarth().fitExtent(
        [
          [18, 18],
          [MAP_WIDTH - 18, MAP_HEIGHT - 18]
        ],
        { type: "Sphere" }
      ),
    []
  );

  const path = useMemo(() => geoPath(projection), [projection]);
  const transform = buildTransform(position);

  const countryByName = useMemo(() => {
    const map = new Map<string, MapCountry>();

    for (const country of countries) {
      map.set(normalizeCountryName(country.name), country);

      if (country.code) {
        map.set(country.code.toLowerCase(), country);
      }
    }

    return map;
  }, [countries]);

  function getMatchedCountry(mapName: string) {
    return countryByName.get(normalizeCountryName(resolveCountryName(mapName)));
  }

  function zoomBy(delta: number) {
    setPosition((current) => ({
      ...current,
      zoom: clamp(Number((current.zoom + delta).toFixed(2)), MIN_ZOOM, MAX_ZOOM)
    }));
  }

  function resetView() {
    setPosition({
      x: 0,
      y: 0,
      zoom: 1
    });
  }

  function openCountry(country: MapCountry | undefined) {
    if (!country || hasDraggedRef.current || isPinchingRef.current) {
      return;
    }

    setSelectedCountry(country);
  }

  function goToSelectedCountry() {
    if (!selectedCountry) return;

    router.push(`/country/${selectedCountry.slug}`);
  }

  function handleCountryKeyDown(
    event: KeyboardEvent<SVGPathElement>,
    country: MapCountry | undefined
  ) {
    if (country && (event.key === "Enter" || event.key === " ")) {
      event.preventDefault();
      setSelectedCountry(country);
    }
  }

  function capturePointerIfNeeded(
    event: PointerEvent<SVGSVGElement>,
    drag: DragState
  ) {
    if (drag.captured) return;

    try {
      event.currentTarget.setPointerCapture(event.pointerId);
      drag.captured = true;
    } catch {
      // Ignore pointer capture errors.
    }
  }

  function handlePointerDown(event: PointerEvent<SVGSVGElement>) {
    if (isPinchingRef.current) return;

    dragRef.current = {
      pointerId: event.pointerId,
      pointerType: event.pointerType,
      originX: event.clientX,
      originY: event.clientY,
      startX: position.x,
      startY: position.y,
      mode: "none",
      captured: false
    };

    hasDraggedRef.current = false;
  }

  function handlePointerMove(event: PointerEvent<SVGSVGElement>) {
    if (isPinchingRef.current) return;

    const drag = dragRef.current;

    if (!drag || drag.pointerId !== event.pointerId) return;

    const dx = event.clientX - drag.originX;
    const dy = event.clientY - drag.originY;
    const absX = Math.abs(dx);
    const absY = Math.abs(dy);

    if (drag.mode === "none" && absX + absY > 6) {
      if (drag.pointerType === "touch") {
        drag.mode = absX > absY ? "map" : "scroll";
      } else {
        drag.mode = "map";
      }
    }

    if (drag.mode === "scroll") return;

    if (drag.mode === "map") {
      event.preventDefault();
      capturePointerIfNeeded(event, drag);

      if (absX + absY > 5) {
        hasDraggedRef.current = true;
      }

      setPosition((current) => ({
        ...current,
        x: drag.startX + dx,
        y: drag.startY + dy
      }));
    }
  }

  function handlePointerUp(event: PointerEvent<SVGSVGElement>) {
    const drag = dragRef.current;

    if (drag?.pointerId === event.pointerId) {
      if (drag.captured) {
        try {
          event.currentTarget.releasePointerCapture(event.pointerId);
        } catch {
          // Ignore release errors.
        }
      }

      dragRef.current = null;
    }
  }

  function handleTouchStart(event: TouchEvent<SVGSVGElement>) {
    if (event.touches.length !== 2) return;

    const distance = getTouchDistance(event);
    const center = getTouchCenter(event);

    isPinchingRef.current = true;
    hasDraggedRef.current = true;
    dragRef.current = null;

    pinchRef.current = {
      startDistance: distance,
      startZoom: position.zoom,
      startCenterX: center.x,
      startCenterY: center.y,
      startMapX: position.x,
      startMapY: position.y
    };
  }

  function handleTouchMove(event: TouchEvent<SVGSVGElement>) {
    if (event.touches.length !== 2 || !pinchRef.current) return;

    event.preventDefault();

    const distance = getTouchDistance(event);
    const center = getTouchCenter(event);
    const pinch = pinchRef.current;
    const ratio = distance / pinch.startDistance;

    const nextZoom = clamp(
      Number((pinch.startZoom * ratio).toFixed(2)),
      MIN_ZOOM,
      MAX_ZOOM
    );

    const dx = center.x - pinch.startCenterX;
    const dy = center.y - pinch.startCenterY;

    setPosition({
      x: pinch.startMapX + dx,
      y: pinch.startMapY + dy,
      zoom: nextZoom
    });
  }

  function handleTouchEnd(event: TouchEvent<SVGSVGElement>) {
    if (event.touches.length < 2) {
      pinchRef.current = null;

      window.setTimeout(() => {
        isPinchingRef.current = false;
        hasDraggedRef.current = false;
      }, 140);
    }
  }

  function handleWheel(event: WheelEvent<SVGSVGElement>) {
    event.preventDefault();
    zoomBy(event.deltaY < 0 ? 0.25 : -0.25);
  }

  function updateTooltip(
    event: MouseEvent<SVGPathElement>,
    mapName: string,
    country: MapCountry | undefined
  ) {
    setTooltip({
      x: event.clientX,
      y: event.clientY,
      name: country?.name || resolveCountryName(mapName),
      flagEmoji: country?.flagEmoji,
      available: Boolean(country),
      placeCount: country?.placeCount
    });
  }

  return (
    <div className="grid gap-4 lg:grid-cols-[minmax(0,1fr)_18rem]">
      <div className="relative min-h-[22rem] overflow-hidden border border-neutral-200 bg-white sm:min-h-[30rem]">
        {isLoading ? <MapSkeleton /> : null}

        <div className="absolute left-3 top-3 z-10 flex items-center gap-2 sm:left-4 sm:top-4">
          <span className="border border-sky-200 bg-sky-50 px-3 py-1 text-[11px] font-medium text-sky-700 sm:text-xs">
            {countries.length} guides ready
          </span>
        </div>

        <div className="absolute right-3 top-3 z-10 flex overflow-hidden border border-black bg-white sm:right-4 sm:top-4">
          <button
            type="button"
            className="h-8 w-8 border-r border-black text-base font-semibold hover:bg-black hover:text-white sm:h-9 sm:w-9 sm:text-lg"
            aria-label="Zoom in"
            onClick={() => zoomBy(0.35)}
          >
            +
          </button>

          <button
            type="button"
            className="h-8 w-8 border-r border-black text-base font-semibold hover:bg-black hover:text-white sm:h-9 sm:w-9 sm:text-lg"
            aria-label="Zoom out"
            onClick={() => zoomBy(-0.35)}
          >
            -
          </button>

          <button
            type="button"
            className="h-8 px-2 text-[11px] font-semibold hover:bg-black hover:text-white sm:h-9 sm:px-3 sm:text-xs"
            onClick={resetView}
          >
            Reset
          </button>
        </div>

        <div className="absolute bottom-3 right-3 z-10 hidden border border-neutral-200 bg-white/90 px-3 py-2 text-xs text-neutral-600 md:block">
          Drag to move · Scroll to zoom · Click country
        </div>

        <svg
          viewBox={`0 0 ${MAP_WIDTH} ${MAP_HEIGHT}`}
          className={[
            "block h-[22rem] w-full select-none bg-sky-50/40 sm:h-[30rem]",
            isLoading ? "opacity-0" : "opacity-100"
          ].join(" ")}
          style={{
            touchAction: "pan-y"
          }}
          role="img"
          aria-label="Interactive world map"
          onPointerDown={handlePointerDown}
          onPointerMove={handlePointerMove}
          onPointerUp={handlePointerUp}
          onPointerCancel={handlePointerUp}
          onTouchStart={handleTouchStart}
          onTouchMove={handleTouchMove}
          onTouchEnd={handleTouchEnd}
          onTouchCancel={handleTouchEnd}
          onWheel={handleWheel}
          onDoubleClick={() => zoomBy(0.35)}
        >
          <rect width={MAP_WIDTH} height={MAP_HEIGHT} fill="#f8fbff" />

          <g transform={transform}>
            {geographies.map((geography) => {
              const mapName = getFeatureName(geography);
              const matched = getMatchedCountry(mapName);
              const isAvailable = Boolean(matched);
              const isHovered = hoveredName === mapName;

              return (
                <path
                  key={`${mapName}-${geography.id ?? ""}`}
                  d={path(geography) ?? ""}
                  fill={
                    isHovered
                      ? isAvailable
                        ? "#000000"
                        : "#cbd5e1"
                      : isAvailable
                        ? "#2563eb"
                        : "#e5e7eb"
                  }
                  stroke="#ffffff"
                  strokeWidth={0.7}
                  vectorEffect="non-scaling-stroke"
                  className="transition-colors duration-150"
                  style={{
                    cursor: isAvailable ? "pointer" : "grab",
                    outline: "none"
                  }}
                  role={isAvailable ? "link" : "img"}
                  tabIndex={isAvailable ? 0 : -1}
                  aria-label={`${matched?.name || resolveCountryName(mapName)} ${
                    isAvailable ? "available guide" : "coming soon"
                  }`}
                  onMouseEnter={(event) => {
                    setHoveredName(mapName);
                    updateTooltip(event, mapName, matched);
                  }}
                  onMouseMove={(event) => updateTooltip(event, mapName, matched)}
                  onMouseLeave={() => {
                    setHoveredName(null);
                    setTooltip(null);
                  }}
                  onClick={(event) => {
                    event.stopPropagation();
                    openCountry(matched);
                  }}
                  onKeyDown={(event) => handleCountryKeyDown(event, matched)}
                />
              );
            })}
          </g>

          {loadError ? (
            <text
              x={MAP_WIDTH / 2}
              y={MAP_HEIGHT / 2}
              textAnchor="middle"
              className="fill-neutral-500 text-sm"
            >
              Map data unavailable
            </text>
          ) : null}
        </svg>

        <MapTooltip tooltip={tooltip} />
      </div>

      <aside className="grid content-start gap-3">
        <div className="border border-neutral-200 bg-white p-4">
          <p className="text-xs font-semibold uppercase tracking-wide text-neutral-500">
            Available guides
          </p>

          <p className="mt-2 text-3xl font-semibold">{countries.length}</p>

          <p className="mt-2 text-sm leading-6 text-neutral-600">
            Tap a highlighted country to preview it. Use two fingers to zoom the
            map on mobile.
          </p>
        </div>

        {countries.slice(0, 4).map((country) => (
          <CountryMapCard key={country.id} country={country} />
        ))}
      </aside>

      <CountryConfirmModal
        country={selectedCountry}
        onClose={() => setSelectedCountry(null)}
        onOpen={goToSelectedCountry}
      />
    </div>
  );
}