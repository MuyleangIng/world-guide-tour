import type { Metadata } from "next";
import { PlannerForm } from "@/components/planner/PlannerForm";
import { getCities, getCountries } from "@/lib/db";

export const metadata: Metadata = {
  title: "Trip Planner",
  description:
    "Choose a country, city, days, budget, style, and interests to build a simple travel schedule."
};

export default async function PlannerPage() {
  const [countries, cities] = await Promise.all([getCountries(), getCities()]);

  return (
    <main className="mx-auto max-w-6xl px-4 py-10">
      <div className="mb-8 max-w-3xl">
        <p className="text-xs font-semibold uppercase tracking-wide text-neutral-500">
          Planner
        </p>
        <h1 className="mt-2 text-4xl font-semibold">Build a simple trip schedule</h1>
        <p className="mt-3 text-neutral-600">
          The MVP planner chooses a matching itinerary template when available,
          then falls back to a static day-by-day schedule.
        </p>
      </div>
      <PlannerForm countries={countries} cities={cities} />
    </main>
  );
}
