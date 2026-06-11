import { parsePlan } from "@/lib/itinerary";
import type { ItineraryTemplate } from "@/lib/types";

export function ItineraryCard({ template }: { template: ItineraryTemplate }) {
  const days = parsePlan(template.plan_json);

  return (
    <article className="border border-neutral-200 bg-white p-5">
      <div className="flex flex-col gap-2 sm:flex-row sm:items-start sm:justify-between">
        <div>
          <p className="text-xs font-semibold uppercase tracking-wide text-neutral-500">
            {template.days} days
          </p>
          <h3 className="mt-2 text-lg font-semibold">{template.title}</h3>
        </div>
        <p className="text-sm text-neutral-600">
          {[template.budget_type, template.travel_style]
            .filter(Boolean)
            .join(" / ")}
        </p>
      </div>
      <ol className="mt-4 grid gap-3">
        {days.slice(0, 3).map((day) => (
          <li key={day.day} className="border-t border-neutral-100 pt-3">
            <p className="text-sm font-medium">Day {day.day}</p>
            <p className="mt-1 text-sm leading-6 text-neutral-600">
              {day.morning} {day.afternoon}
            </p>
          </li>
        ))}
      </ol>
    </article>
  );
}
