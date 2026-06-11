import type { Metadata } from "next";

const siteName = "WorldTrip Guide";

export const siteUrl =
  process.env.NEXT_PUBLIC_SITE_URL || "http://localhost:3000";

type SeoInput = {
  title: string;
  description: string;
  path?: string;
  image?: string | null;
  type?: "website" | "article";
  noIndex?: boolean;
};

function absoluteUrl(pathOrUrl?: string | null) {
  if (!pathOrUrl) {
    return `${siteUrl}/og/default.png`;
  }

  if (pathOrUrl.startsWith("http://") || pathOrUrl.startsWith("https://")) {
    return pathOrUrl;
  }

  return `${siteUrl}${pathOrUrl.startsWith("/") ? pathOrUrl : `/${pathOrUrl}`}`;
}

export function buildMetadata({
  title,
  description,
  path = "/",
  image,
  type = "website",
  noIndex = false
}: SeoInput): Metadata {
  const url = absoluteUrl(path);
  const ogImage = absoluteUrl(image || "/og/default.png");

  return {
    title,
    description,
    alternates: {
      canonical: url
    },
    openGraph: {
      title,
      description,
      url,
      siteName,
      type,
      images: [
        {
          url: ogImage,
          width: 1200,
          height: 630,
          alt: title
        }
      ]
    },
    twitter: {
      card: "summary_large_image",
      title,
      description,
      images: [ogImage]
    },
    robots: noIndex
      ? {
          index: false,
          follow: false
        }
      : {
          index: true,
          follow: true,
          googleBot: {
            index: true,
            follow: true,
            "max-image-preview": "large",
            "max-snippet": -1,
            "max-video-preview": -1
          }
        }
  };
}

export function countryTitle(countryName: string) {
  return `${countryName} Travel Guide | Places, Map and Trip Planner`;
}

export function countryDescription(countryName: string) {
  return `Explore ${countryName} travel guides, regions, cities, tourist places, maps, local tips, and simple trip schedules.`;
}

export function regionTitle(regionName: string, countryName: string) {
  return `${regionName} Travel Guide | ${countryName}`;
}

export function regionDescription(regionName: string, countryName: string) {
  return `Explore ${regionName} in ${countryName}, including cities, tourist places, maps, local tips, and trip ideas.`;
}

export function cityTitle(cityName: string, countryName: string) {
  return `${cityName} Travel Guide | ${countryName}`;
}

export function cityDescription(cityName: string, countryName: string) {
  return `Discover ${cityName} in ${countryName}, including tourist places, maps, local tips, and travel schedules.`;
}

export function placeTitle(placeName: string) {
  return `${placeName} Guide | Location, Map, Opening Hours and Tips`;
}

export function placeDescription(placeName: string, countryName?: string) {
  return `Explore ${placeName}${countryName ? ` in ${countryName}` : ""}, including map location, opening hours, travel tips, and nearby places.`;
}