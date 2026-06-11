import { NextResponse } from "next/server";
import { getRecommendations } from "@/lib/db";

export async function GET() {
  const recommendations = await getRecommendations();
  return NextResponse.json({ recommendations });
}
