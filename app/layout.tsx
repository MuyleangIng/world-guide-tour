import type { Metadata, Viewport } from "next";
import { NetworkWatcher } from "@/components/system/NetworkWatcher";
import { siteUrl } from "@/lib/seo";
import "./globals.css";

export const metadata: Metadata = {
  metadataBase: new URL(siteUrl),
  applicationName: "WorldTrip Guide",
  title: {
    default: "WorldTrip Guide",
    template: "%s | WorldTrip Guide"
  },
  description:
    "Explore countries, cities, tourist places, local tips, maps, and simple travel schedules.",
  keywords: [
    "travel guide",
    "world travel",
    "tourist places",
    "country guide",
    "trip planner",
    "travel map",
    "local tips"
  ],
  authors: [{ name: "WorldTrip Guide" }],
  creator: "WorldTrip Guide",
  publisher: "WorldTrip Guide",
  formatDetection: {
    email: false,
    address: false,
    telephone: false
  },
  alternates: {
    canonical: "/"
  },
  openGraph: {
    type: "website",
    locale: "en_US",
    url: "/",
    siteName: "WorldTrip Guide",
    title: "WorldTrip Guide",
    description:
      "Explore countries, cities, tourist places, local tips, maps, and simple travel schedules.",
    images: [
      {
        url: "/og/default.png",
        width: 1200,
        height: 630,
        alt: "WorldTrip Guide"
      }
    ]
  },
  twitter: {
    card: "summary_large_image",
    title: "WorldTrip Guide",
    description:
      "Explore countries, cities, tourist places, local tips, maps, and simple travel schedules.",
    images: ["/og/default.png"]
  },
  icons: {
    icon: "/favicon.ico",
    shortcut: "/favicon.ico",
    apple: "/apple-touch-icon.png"
  },
  manifest: "/site.webmanifest",
  robots: {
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

export const viewport: Viewport = {
  width: "device-width",
  initialScale: 1,
  maximumScale: 5,
  themeColor: "#ffffff",
  colorScheme: "light"
};

export default function RootLayout({
  children
}: Readonly<{
  children: React.ReactNode;
}>) {
  return (
    <html lang="en">
      <body>
        <NetworkWatcher />
        {children}
      </body>
    </html>
  );
}