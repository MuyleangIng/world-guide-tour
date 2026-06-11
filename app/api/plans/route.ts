import { NextRequest, NextResponse } from "next/server";
import {
  createResource,
  getPlanItems,
  getPlansBySession,
  getPlaces
} from "@/lib/db";
import { getOrCreateSessionId } from "@/lib/favorites";
import type { TravelPlan, TravelPlanItem } from "@/lib/types";

export async function GET() {
  const sessionId = await getOrCreateSessionId();
  const plans = await getPlansBySession(sessionId);
  const items = await Promise.all(
    plans.map(async (plan) => ({ plan, items: await getPlanItems(plan.id) }))
  );
  return NextResponse.json({ plans: items });
}

export async function POST(request: NextRequest) {
  const sessionId = await getOrCreateSessionId();
  const body = (await request.json()) as {
    title?: string;
    country_id?: string;
    region_id?: string;
    city_id?: string;
    start_date?: string;
    days?: number;
    budget_type?: string;
    travel_style?: string;
    place_ids?: string[];
  };
  const places = await getPlaces();
  const selectedPlaces = places.filter((place) => body.place_ids?.includes(place.id));
  const days = Math.max(1, Math.min(Number(body.days) || selectedPlaces.length || 1, 14));

  const plan = await createResource<TravelPlan>("travel_plans", {
    id: `plan-${crypto.randomUUID()}`,
    session_id: sessionId,
    title: body.title || "WorldTrip Travel Plan",
    country_id: body.country_id || selectedPlaces[0]?.country_id || null,
    region_id: body.region_id || selectedPlaces[0]?.region_id || null,
    city_id: body.city_id || selectedPlaces[0]?.city_id || null,
    start_date: body.start_date || new Date().toISOString().slice(0, 10),
    days,
    budget_type: body.budget_type || "normal",
    travel_style: body.travel_style || "culture",
    status: "draft",
    is_public: 0
  });

  const items = await Promise.all(
    selectedPlaces.map((place, index) =>
      createResource<TravelPlanItem>("travel_plan_items", {
        id: `plan-item-${crypto.randomUUID()}`,
        plan_id: plan.id,
        place_id: place.id,
        day_number: (index % days) + 1,
        start_time: index % 2 === 0 ? "09:00" : "14:00",
        end_time: index % 2 === 0 ? "11:00" : "16:00",
        title: place.name,
        description: place.short_description,
        address: place.address,
        latitude: place.latitude,
        longitude: place.longitude,
        sort_order: index
      })
    )
  );

  return NextResponse.json({ plan, items }, { status: 201 });
}
