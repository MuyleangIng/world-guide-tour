import { NextResponse } from "next/server";
import { getPlansBySession, updateResource } from "@/lib/db";
import { getOrCreateSessionId } from "@/lib/favorites";
import { makeShareSlug } from "@/lib/plans";

type Context = {
  params: Promise<{ id: string }>;
};

export async function POST(_request: Request, context: Context) {
  const sessionId = await getOrCreateSessionId();
  const { id } = await context.params;
  const plan = (await getPlansBySession(sessionId)).find((item) => item.id === id);
  if (!plan) {
    return NextResponse.json({ error: "Not found" }, { status: 404 });
  }

  const shareSlug = plan.share_slug || makeShareSlug(plan.title);
  const updated = await updateResource("travel_plans", id, {
    ...plan,
    share_slug: shareSlug,
    is_public: 1,
    status: "shared"
  });

  return NextResponse.json({
    plan: updated,
    shareUrl: `/plan/${shareSlug}`
  });
}
