import { NextRequest, NextResponse } from "next/server";
import {
  deleteResource,
  getPlanById,
  getPlanItems,
  getPlansBySession,
  updateResource
} from "@/lib/db";
import { getOrCreateSessionId } from "@/lib/favorites";

type Context = {
  params: Promise<{ id: string }>;
};

async function getSessionPlan(id: string) {
  const sessionId = await getOrCreateSessionId();
  const plan = (await getPlansBySession(sessionId)).find((item) => item.id === id);
  return plan ?? null;
}

export async function GET(_request: NextRequest, context: Context) {
  const { id } = await context.params;
  const plan = (await getSessionPlan(id)) ?? (await getPlanById(id));
  if (!plan) {
    return NextResponse.json({ error: "Not found" }, { status: 404 });
  }
  return NextResponse.json({ plan, items: await getPlanItems(plan.id) });
}

export async function PUT(request: NextRequest, context: Context) {
  const { id } = await context.params;
  const plan = await getSessionPlan(id);
  if (!plan) {
    return NextResponse.json({ error: "Not found" }, { status: 404 });
  }
  const updated = await updateResource("travel_plans", id, await request.json());
  return NextResponse.json({ plan: updated });
}

export async function DELETE(_request: NextRequest, context: Context) {
  const { id } = await context.params;
  const plan = await getSessionPlan(id);
  if (!plan) {
    return NextResponse.json({ error: "Not found" }, { status: 404 });
  }
  await deleteResource("travel_plans", id);
  return NextResponse.json({ ok: true });
}
