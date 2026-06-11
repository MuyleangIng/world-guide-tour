import type { Metadata } from "next";
import Link from "next/link";
import { SectionHeading } from "@/components/ui/Card";
import { getPlanItems, getPlansBySession } from "@/lib/db";
import { getSessionId } from "@/lib/favorites";

export const metadata: Metadata = {
  title: "Session Plans"
};

export default async function AccountPlansPage() {
  const sessionId = await getSessionId();
  const plans = sessionId ? await getPlansBySession(sessionId) : [];

  return (
    <main className="mx-auto max-w-6xl px-4 py-10">
      <SectionHeading
        eyebrow="Anonymous session"
        title="Saved travel plans"
        description="Plans stay in this browser session unless shared by public link."
      />
      <div className="mt-6 grid gap-4">
        {plans.length ? (
          await Promise.all(
            plans.map(async (plan) => {
              const items = await getPlanItems(plan.id);
              return (
                <article key={plan.id} className="border border-neutral-200 p-5">
                  <p className="text-xs font-semibold uppercase tracking-wide text-neutral-500">
                    {items.length} items
                  </p>
                  <h2 className="mt-2 text-xl font-semibold">{plan.title}</h2>
                  {plan.share_slug ? (
                    <Link
                      href={`/plan/${plan.share_slug}`}
                      className="mt-3 inline-block text-sm font-medium underline underline-offset-4"
                    >
                      Open shared plan
                    </Link>
                  ) : null}
                </article>
              );
            })
          )
        ) : (
          <p className="border border-neutral-200 p-5 text-sm text-neutral-600">
            No saved plans yet. Build one from the planner.
          </p>
        )}
      </div>
    </main>
  );
}
