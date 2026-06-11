import { NextResponse } from "next/server";
import { getPlanById, getPlanItems, getPlansBySession } from "@/lib/db";
import { getOrCreateSessionId } from "@/lib/favorites";
import { buildIcs } from "@/lib/plans";

type Context = {
  params: Promise<{ id: string }>;
};

export async function GET(_request: Request, context: Context) {
  const sessionId = await getOrCreateSessionId();
  const { id } = await context.params;
  const sessionPlan = (await getPlansBySession(sessionId)).find(
    (item) => item.id === id
  );
  const plan = sessionPlan ?? (await getPlanById(id));
  if (!plan || (!sessionPlan && plan.is_public !== 1)) {
    return NextResponse.json({ error: "Not found" }, { status: 404 });
  }

  const ics = buildIcs(plan, await getPlanItems(plan.id));
  return new NextResponse(ics, {
    headers: {
      "Content-Type": "text/calendar; charset=utf-8",
      "Content-Disposition": "attachment; filename=\"worldtrip-plan.ics\""
    }
  });
}
