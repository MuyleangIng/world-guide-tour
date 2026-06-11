import type { Recommendation } from "@/lib/types";

export function RecommendationList({
  recommendations
}: {
  recommendations: Recommendation[];
}) {
  return (
    <div className="grid gap-3">
      {recommendations.map((recommendation, index) => (
        <article
          key={recommendation.id}
          className="grid gap-3 border border-neutral-200 bg-white p-5 sm:grid-cols-[3rem_1fr]"
        >
          <div className="text-2xl font-semibold tabular-nums text-neutral-300">
            {String(index + 1).padStart(2, "0")}
          </div>
          <div>
            <p className="text-xs font-semibold uppercase tracking-wide text-neutral-500">
              {recommendation.type}
            </p>
            <h3 className="mt-1 text-lg font-semibold">
              {recommendation.title}
            </h3>
            <p className="mt-2 text-sm leading-6 text-neutral-600">
              {recommendation.summary}
            </p>
          </div>
        </article>
      ))}
    </div>
  );
}
