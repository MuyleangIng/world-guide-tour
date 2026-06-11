"use client";

import { useMemo, useState } from "react";
import L from "leaflet";
import { MapContainer, Marker, Popup, TileLayer } from "react-leaflet";
import { PlaceMarkerPreview } from "@/components/maps/PlaceMarkerPreview";
import type { MapPoint, MapViewProps } from "@/components/maps/types";

function getDefaultCenter(points: MapPoint[]) {
  if (points.length === 0) {
    return { lat: 12.5657, lng: 104.991 };
  }

  return {
    lat: points.reduce((sum, point) => sum + point.latitude, 0) / points.length,
    lng: points.reduce((sum, point) => sum + point.longitude, 0) / points.length
  };
}

const cityIcon = L.divIcon({
  className: "",
  html: '<span class="block h-4 w-4 rounded-full border-2 border-white bg-black shadow"></span>',
  iconSize: [16, 16],
  iconAnchor: [8, 8]
});

const placeIcon = L.divIcon({
  className: "",
  html: '<span class="block h-4 w-4 rounded-full border-2 border-white bg-blue-600 shadow"></span>',
  iconSize: [16, 16],
  iconAnchor: [8, 8]
});

export function LeafletMapView({
  points,
  center,
  zoom = 6
}: MapViewProps) {
  const [selectedId, setSelectedId] = useState(points[0]?.id ?? "");
  const mapCenter = useMemo(() => center || getDefaultCenter(points), [center, points]);

  return (
    <MapContainer
      center={[mapCenter.lat, mapCenter.lng]}
      zoom={zoom}
      scrollWheelZoom
      className="h-[420px] w-full"
    >
      <TileLayer
        attribution='&copy; <a href="https://www.openstreetmap.org/copyright">OpenStreetMap</a>'
        url="https://{s}.tile.openstreetmap.org/{z}/{x}/{y}.png"
      />
      {points.map((point) => (
        <Marker
          key={point.id}
          position={[point.latitude, point.longitude]}
          icon={point.kind === "city" ? cityIcon : placeIcon}
          eventHandlers={{ click: () => setSelectedId(point.id) }}
        >
          <Popup>
            <PlaceMarkerPreview
              point={points.find((item) => item.id === selectedId) || point}
            />
          </Popup>
        </Marker>
      ))}
    </MapContainer>
  );
}

