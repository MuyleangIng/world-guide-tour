import type { Metadata } from "next";
import Link from "next/link";
import { SectionHeading } from "@/components/ui/Card";
import { ButtonLink } from "@/components/ui/Button";
import { Field, Input, Select } from "@/components/ui/Input";
import { getCountries, getContentDrafts, getScrapeJobs } from "@/lib/db";

export const metadata: Metadata = {
  title: "AI Scraper"
};

export default async function AdminScraperPage() {
  const [countries, jobs, drafts] = await Promise.all([
    getCountries(),
    getScrapeJobs(),
    getContentDrafts()
  ]);

  return (
    <div className="grid gap-8">
      <SectionHeading
        eyebrow="Admin"
        title="AI scraper/import"
        description="Create safe content drafts from source URLs. Drafts must be reviewed before publishing."
      />
      <form
        action="/api/admin/scraper/jobs"
        method="post"
        className="grid gap-4 border border-neutral-200 bg-white p-5"
      >
        <Field label="Source URL">
          <Input name="source_url" type="url" required placeholder="https://..." />
        </Field>
        <Field label="Source name">
          <Input name="source_name" placeholder="Tourism board, blog, source name" />
        </Field>
        <Field label="Draft type">
          <Select name="target_type" defaultValue="place">
            <option value="place">Place</option>
            <option value="city">City</option>
            <option value="region">Region</option>
            <option value="tip">Local tip</option>
          </Select>
        </Field>
        <Field label="Country">
          <Select name="target_country_id" defaultValue="">
            <option value="">Not set</option>
            {countries.map((country) => (
              <option key={country.id} value={country.id}>
                {country.name}
              </option>
            ))}
          </Select>
        </Field>
        <button className="inline-flex min-h-11 items-center justify-center border border-black bg-black px-4 py-2 text-sm font-medium text-white">
          Create review draft
        </button>
      </form>
      <div className="flex flex-wrap items-center gap-3">
        <ButtonLink href="/admin/scraper/drafts" variant="secondary">
          Review drafts
        </ButtonLink>
        <p className="text-sm text-neutral-600">
          {jobs.length} jobs, {drafts.filter((draft) => draft.status === "draft").length} drafts waiting.
        </p>
      </div>
      <section className="grid gap-3">
        {jobs.slice(0, 8).map((job) => (
          <Link
            key={job.id}
            href="/admin/scraper/drafts"
            className="border border-neutral-200 bg-white p-4 text-sm hover:border-black"
          >
            <p className="font-medium">{job.source_name || job.source_url}</p>
            <p className="mt-1 text-neutral-600">{job.status}</p>
          </Link>
        ))}
      </section>
    </div>
  );
}
