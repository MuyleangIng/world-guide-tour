import Link from "next/link";
import { notFound } from "next/navigation";
import { AppMap } from "@/components/maps/AppMap";
import { SectionHeading } from "@/components/ui/Card";
import { getPlanByShareSlug, getPlanItems, getPlaces } from "@/lib/db";
import { googleCalendarUrl } from "@/lib/plans";

export default async function SharedPlanPage({
  params
}: {
  params: Promise<{ shareSlug: string }>;
}) {
  const { shareSlug } = await params;
  const plan = await getPlanByShareSlug(shareSlug);
  if (!plan || plan.is_public !== 1) {
    notFound();
  }

  const [items, places] = await Promise.all([
    getPlanItems(plan.id),
    getPlaces()
  ]);
  const planPlaces = places.filter((place) =>
    items.some((item) => item.place_id === place.id)
  );
  const shareUrl = `/plan/${shareSlug}`;
  const mailto = `mailto:?subject=${encodeURIComponent(
    "My WorldTrip Guide Plan"
  )}&body=${encodeURIComponent(`Here is my travel plan: ${shareUrl}`)}`;

  return (
    <main className="mx-auto max-w-6xl px-4 py-10">
      <SectionHeading
        eyebrow="Shared travel plan"
        title={plan.title}
        description={`${plan.start_date || "Flexible dates"} · ${
          plan.days || 1
        } day plan`}
      />
      <div className="mb-8 flex flex-wrap gap-3">
        <Link
          href={`/api/plans/${plan.id}/calendar`}
          className="inline-flex min-h-11 items-center border border-black bg-black px-4 py-2 text-sm font-medium text-white"
        >
          Export .ics
        </Link>
        <Link
          href={mailto}
          className="inline-flex min-h-11 items-center border border-black px-4 py-2 text-sm font-medium"
        >
          Share by email
        </Link>
      </div>

      <AppMap places={planPlaces} title="Plan map" />

      <section className="mt-10 grid gap-4">
        {items.map((item) => (
          <article key={item.id} className="border border-neutral-200 bg-white p-5">
            <p className="text-xs font-semibold uppercase tracking-wide text-neutral-500">
              Day {item.day_number || 1} · {item.start_time || "Flexible"}
            </p>
            <h2 className="mt-2 text-xl font-semibold">{item.title}</h2>
            <p className="mt-2 text-sm leading-6 text-neutral-600">
              {item.description || item.address || "Travel block"}
            </p>
            <div className="mt-4 flex flex-wrap gap-2">
              <Link
                href={googleCalendarUrl(plan, item)}
                className="inline-flex min-h-10 items-center border border-neutral-300 px-3 text-sm font-medium"
                target="_blank"
              >
                Add to Google Calendar
              </Link>
            </div>
          </article>
        ))}
      </section>
    </main>
  );
}
