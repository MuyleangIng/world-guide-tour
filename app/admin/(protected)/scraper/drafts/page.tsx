import type { Metadata } from "next";
import { SectionHeading } from "@/components/ui/Card";
import { getContentDrafts } from "@/lib/db";

export const metadata: Metadata = {
  title: "Draft Review"
};

export default async function DraftReviewPage() {
  const drafts = await getContentDrafts();

  return (
    <div className="grid gap-6">
      <SectionHeading
        eyebrow="Admin"
        title="Draft review"
        description="Approve, reject, or publish extracted drafts after manual verification."
      />
      <div className="grid gap-4">
        {drafts.map((draft) => (
          <article key={draft.id} className="border border-neutral-200 bg-white p-5">
            <div className="flex flex-wrap items-start justify-between gap-3">
              <div>
                <p className="text-xs font-semibold uppercase tracking-wide text-neutral-500">
                  {draft.entity_type} / {draft.status}
                </p>
                <pre className="mt-3 max-w-full overflow-auto whitespace-pre-wrap text-sm text-neutral-700">
                  {draft.draft_json}
                </pre>
              </div>
              <form className="flex flex-wrap gap-2" action={`/api/admin/scraper/drafts/${draft.id}`} method="post">
                <button name="action" value="approve" className="border border-black px-3 py-2 text-sm">
                  Approve
                </button>
                <button name="action" value="reject" className="border border-black px-3 py-2 text-sm">
                  Reject
                </button>
              </form>
            </div>
          </article>
        ))}
      </div>
    </div>
  );
}
