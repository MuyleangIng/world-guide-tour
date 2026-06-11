import { NextResponse } from "next/server";
import { getContentDrafts } from "@/lib/db";

export async function GET() {
  const drafts = await getContentDrafts();
  return NextResponse.json({ drafts });
}
