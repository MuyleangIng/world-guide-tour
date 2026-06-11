import Link from "next/link";
import { AdminHeader } from "@/components/admin/AdminHeader";
import { Card } from "@/components/ui/Card";
import { getDashboardStats } from "@/lib/db";
import { getMapProvider } from "@/lib/maps/config";

const cards = [
  { key: "countries", label: "Countries", href: "/admin/countries" },
  { key: "cities", label: "Cities", href: "/admin/cities" },
  { key: "places", label: "Places", href: "/admin/places" },
  {
    key: "recommendations",
    label: "Recommendations",
    href: "/admin/recommendations"
  },
  { key: "publishedTips", label: "Published Tips", href: "/admin/local-tips" },
  { key: "draftTips", label: "Draft Tips", href: "/admin/local-tips" }
] as const;

export default async function AdminDashboardPage() {
  const stats = await getDashboardStats();
  const provider = getMapProvider();
  const hasGoogleKey = Boolean(process.env.NEXT_PUBLIC_GOOGLE_MAPS_API_KEY);

  return (
    <>
      <AdminHeader title="Dashboard" />
      <main className="px-5 py-6">
        <div className="grid gap-4 sm:grid-cols-2 xl:grid-cols-3">
          {cards.map((card) => (
            <Link href={card.href} key={card.key}>
              <Card className="hover:border-black">
                <p className="text-sm font-medium text-neutral-500">
                  {card.label}
                </p>
                <p className="mt-3 text-4xl font-semibold tabular-nums">
                  {stats[card.key]}
                </p>
              </Card>
            </Link>
          ))}
        </div>
        <section className="mt-8 border border-neutral-200 bg-white p-5">
          <h2 className="text-xl font-semibold">Content workflow</h2>
          <p className="mt-2 max-w-2xl text-sm leading-6 text-neutral-600">
            Manage guide content from the sidebar. Public pages read from D1
            when the Cloudflare binding exists and from seed data during local
            development.
          </p>
        </section>
        <section className="mt-4 border border-neutral-200 bg-white p-5">
          <h2 className="text-xl font-semibold">Map settings</h2>
          <dl className="mt-4 grid gap-3 text-sm sm:grid-cols-2">
            <div>
              <dt className="font-medium">Map provider</dt>
              <dd className="mt-1 text-neutral-600">
                {provider === "google" ? "Google" : "Leaflet"}
              </dd>
            </div>
            <div>
              <dt className="font-medium">Google Maps key</dt>
              <dd className="mt-1 text-neutral-600">
                {hasGoogleKey ? "configured" : "missing"}
              </dd>
            </div>
          </dl>
        </section>
      </main>
    </>
  );
}
