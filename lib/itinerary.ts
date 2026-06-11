import {
  getCities,
  getCountries,
  getItineraryTemplates,
  getPlaces
} from "@/lib/db";
import type { ItineraryDay, ItineraryTemplate } from "@/lib/types";

export type PlannerInput = {
  country?: string;
  city?: string;
  days?: number;
  budgetType?: string;
  travelStyle?: string;
  interests?: string[];
};

export type PlannerResult = {
  title: string;
  source: "template" | "fallback";
  days: ItineraryDay[];
  notes: string;
};

export function parsePlan(planJson: string): ItineraryDay[] {
  try {
    const parsed = JSON.parse(planJson) as ItineraryDay[];
    if (Array.isArray(parsed)) {
      return parsed;
    }
  } catch {
    return [];
  }

  return [];
}

function scoreTemplate(template: ItineraryTemplate, input: PlannerInput) {
  let score = 0;
  if (input.city && template.city_id === input.city) {
    score += 5;
  }
  if (input.country && template.country_id === input.country) {
    score += 3;
  }
  if (input.days && template.days === input.days) {
    score += 4;
  }
  if (input.budgetType && template.budget_type === input.budgetType) {
    score += 1;
  }
  if (input.travelStyle && template.travel_style === input.travelStyle) {
    score += 1;
  }

  return score;
}

function fallbackDay(day: number, placeNames: string[]): ItineraryDay {
  const place = placeNames[(day - 1) % Math.max(placeNames.length, 1)];
  return {
    day,
    morning: place
      ? `Start with ${place} while the day is still cool.`
      : "Start with a slow neighborhood walk and breakfast.",
    afternoon: "Add one cultural stop, lunch, and a flexible rest window.",
    evening: "Choose a local dinner spot and keep the route close to transit.",
    notes: "Fallback plan generated from available guide data."
  };
}

export async function buildPlannerResult(input: PlannerInput): Promise<PlannerResult> {
  const [countries, cities, places, templates] = await Promise.all([
    getCountries(),
    getCities(),
    getPlaces(),
    getItineraryTemplates()
  ]);

  const country =
    countries.find((item) => item.slug === input.country) ??
    countries.find((item) => item.id === input.country);
  const city =
    cities.find((item) => item.slug === input.city) ??
    cities.find((item) => item.id === input.city);
  const countryId = country?.id ?? input.country;
  const cityId = city?.id ?? input.city;
  const days = Math.max(1, Math.min(Number(input.days) || 3, 14));

  const matched = templates
    .map((template) => ({
      template,
      score: scoreTemplate(template, {
        ...input,
        country: countryId,
        city: cityId,
        days
      })
    }))
    .filter((item) => item.score > 0)
    .sort((a, b) => b.score - a.score)[0]?.template;

  if (matched) {
    const parsed = parsePlan(matched.plan_json);
    return {
      title: matched.title,
      source: "template",
      days: parsed.length ? parsed : Array.from({ length: days }, (_, index) => fallbackDay(index + 1, [])),
      notes: "Matched from itinerary templates."
    };
  }

  const relevantPlaces = places.filter((place) => {
    if (cityId && place.city_id === cityId) {
      return true;
    }
    if (countryId && place.country_id === countryId) {
      return true;
    }
    return false;
  });

  return {
    title: `${days} Day ${city?.name ?? country?.name ?? "Travel"} Plan`,
    source: "fallback",
    days: Array.from({ length: days }, (_, index) =>
      fallbackDay(
        index + 1,
        relevantPlaces.map((place) => place.name)
      )
    ),
    notes:
      "No exact template matched yet, so this schedule uses a simple static fallback."
  };
}
