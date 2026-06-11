import { NextRequest, NextResponse } from "next/server";
import { createResource, getContentDrafts, getScrapeJobs } from "@/lib/db";
import { requiredString } from "@/lib/validators";

export async function GET() {
  const [jobs, drafts] = await Promise.all([getScrapeJobs(), getContentDrafts()]);
  return NextResponse.json({ jobs, drafts });
}

export async function POST(request: NextRequest) {
  const contentType = request.headers.get("content-type") ?? "";
  const payload =
    contentType.includes("application/json")
      ? ((await request.json()) as Record<string, unknown>)
      : Object.fromEntries((await request.formData()).entries());
  const sourceUrl = requiredString(payload.source_url);
  const sourceName = requiredString(payload.source_name, "Manual source");
  const targetType = requiredString(payload.target_type, "place");

  if (!sourceUrl) {
    return NextResponse.json(
      { error: "source_url is required" },
      { status: 400 }
    );
  }

  const job = await createResource("scrape_jobs", {
    source_name: sourceName,
    source_url: sourceUrl,
    target_type: targetType,
    target_country_id: payload.target_country_id,
    target_region_id: payload.target_region_id,
    target_city_id: payload.target_city_id,
    status: "drafted",
    total_found: 1,
    total_saved: 0
  });

  const draftJson = JSON.stringify({
    title: requiredString(payload.title, sourceName),
    source_url: sourceUrl,
    entity_type: targetType,
    short_description:
      "Draft created from an admin source URL. Review and verify before publishing."
  });

  const draft = await createResource("content_drafts", {
    scrape_job_id: (job as { id: string }).id,
    entity_type: targetType,
    draft_json: draftJson,
    source_url: sourceUrl,
    confidence_score: 0.55,
    needs_verification: 1,
    status: "draft"
  });

  return NextResponse.json({ job, draft }, { status: 201 });
}
