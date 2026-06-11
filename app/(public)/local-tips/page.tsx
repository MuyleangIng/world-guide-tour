import type { Metadata } from "next";
import { getCountries, getLocalTips } from "@/lib/db";

export const metadata: Metadata = {
  title: "Local Tips",
  description: "Published local travel tips for money, transport, etiquette, and culture."
};

export default async function LocalTipsPage() {
  const [tips, countries] = await Promise.all([getLocalTips(), getCountries()]);
  const publishedTips = tips.filter((tip) => tip.is_published === 1);

  return (
    <main className="mx-auto max-w-6xl px-4 py-10">
      <div className="max-w-3xl">
        <p className="text-xs font-semibold uppercase tracking-wide text-neutral-500">
          Local tips
        </p>
        <h1 className="mt-2 text-4xl font-semibold">Small notes for smoother travel</h1>
        <p className="mt-3 text-neutral-600">
          Practical notes on cash, etiquette, transit, restaurants, and temple
          visits.
        </p>
      </div>
      <section className="mt-8 grid gap-4 md:grid-cols-2">
        {publishedTips.map((tip) => {
          const country = countries.find((item) => item.id === tip.country_id);
          return (
            <article key={tip.id} className="border border-neutral-200 p-5">
              <p className="text-xs font-semibold uppercase tracking-wide text-neutral-500">
                {tip.category || "tip"} {country ? ` / ${country.name}` : ""}
              </p>
              <h2 className="mt-2 text-xl font-semibold">{tip.title}</h2>
              <p className="mt-3 text-sm leading-6 text-neutral-600">
                {tip.tip}
              </p>
            </article>
          );
        })}
      </section>
    </main>
  );
}
