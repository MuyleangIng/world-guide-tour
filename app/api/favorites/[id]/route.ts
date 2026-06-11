import { NextResponse } from "next/server";
import { deleteResource, getFavoritesBySession } from "@/lib/db";
import { getOrCreateSessionId } from "@/lib/favorites";

type Context = {
  params: Promise<{ id: string }>;
};

export async function DELETE(_request: Request, context: Context) {
  const sessionId = await getOrCreateSessionId();
  const { id } = await context.params;
  const favorite = (await getFavoritesBySession(sessionId)).find(
    (item) => item.id === id
  );

  if (!favorite) {
    return NextResponse.json({ error: "Not found" }, { status: 404 });
  }

  await deleteResource("favorites", id);
  return NextResponse.json({ ok: true });
}
