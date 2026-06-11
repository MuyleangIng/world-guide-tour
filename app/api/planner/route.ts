import { NextRequest, NextResponse } from "next/server";
import { buildPlannerResult } from "@/lib/itinerary";

export async function POST(request: NextRequest) {
  const body = (await request.json()) as {
    country?: string;
    city?: string;
    days?: number;
    budgetType?: string;
    travelStyle?: string;
    interests?: string[];
  };

  const result = await buildPlannerResult(body);
  return NextResponse.json(result);
}
