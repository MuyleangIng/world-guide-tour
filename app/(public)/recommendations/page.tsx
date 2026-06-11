import type { Metadata } from "next";
import { RecommendationList } from "@/components/travel/RecommendationList";
import { getRecommendations } from "@/lib/db";

export const metadata: Metadata = {
  title: "Recommendations",
  description: "Ranked travel recommendation lists for countries, cities, and places."
};

export default async function RecommendationsPage() {
  const recommendations = await getRecommendations();

  return (
    <main className="mx-auto max-w-6xl px-4 py-10">
      <div className="max-w-3xl">
        <p className="text-xs font-semibold uppercase tracking-wide text-neutral-500">
          Recommendations
        </p>
        <h1 className="mt-2 text-4xl font-semibold">Travel recommendation lists</h1>
        <p className="mt-3 text-neutral-600">
          Manual rankings for first-time travelers, food trips, history routes,
          weekend cities, and featured places.
        </p>
      </div>
      <section className="mt-8">
        <RecommendationList recommendations={recommendations} />
      </section>
    </main>
  );
}
