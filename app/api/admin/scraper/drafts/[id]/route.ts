import { NextRequest, NextResponse } from "next/server";
import { updateResource } from "@/lib/db";
import { requiredString } from "@/lib/validators";

async function setDraftStatus(
  id: string,
  action: string,
  reviewNote?: unknown
) {
  const status =
    action === "approve"
      ? "approved"
      : action === "reject"
      ? "rejected"
      : action === "publish"
      ? "published"
      : "draft";

  return updateResource("content_drafts", id, {
    status,
    review_note: reviewNote
  });
}

export async function PATCH(
  request: NextRequest,
  { params }: { params: Promise<{ id: string }> }
) {
  const { id } = await params;
  const payload = (await request.json()) as Record<string, unknown>;
  const action = requiredString(payload.action, "draft");
  const draft = await setDraftStatus(id, action, payload.review_note);

  if (!draft) {
    return NextResponse.json({ error: "Draft not found" }, { status: 404 });
  }

  return NextResponse.json({ draft });
}

export async function POST(
  request: NextRequest,
  context: { params: Promise<{ id: string }> }
) {
  const formData = await request.formData();
  const action = String(formData.get("action") ?? "draft");
  const reviewNote = String(formData.get("review_note") ?? "");
  const { id } = await context.params;
  const draft = await setDraftStatus(id, action, reviewNote);

  if (!draft) {
    return NextResponse.json({ error: "Draft not found" }, { status: 404 });
  }

  return NextResponse.json({ draft });
}
