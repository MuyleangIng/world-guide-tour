import { getMemoryStore } from "@/lib/store";
import { slugify } from "@/lib/slug";
import type {
  City,
  Country,
  Favorite,
  ItineraryTemplate,
  LocalTip,
  Place,
  Region,
  Recommendation,
  ResourceName,
  ContentDraft,
  ScrapeJob,
  ScrapedSource,
  TravelPlan,
  TravelPlanItem,
  TravelStore
} from "@/lib/types";
import { integerOrZero, numberOrNull, requiredString } from "@/lib/validators";

type D1Result<T> = {
  results?: T[];
};

type D1PreparedStatement = {
  bind: (...values: unknown[]) => D1PreparedStatement;
  all: <T>() => Promise<D1Result<T>>;
  first: <T>() => Promise<T | null>;
  run: () => Promise<unknown>;
};

type D1DatabaseLike = {
  prepare: (query: string) => D1PreparedStatement;
};

type DbEnv = {
  DB?: D1DatabaseLike;
};

const tableFields: Record<ResourceName, string[]> = {
  countries: [
    "id",
    "name",
    "slug",
    "code",
    "flag_emoji",
    "capital",
    "currency",
    "language",
    "timezone",
    "short_description",
    "best_season",
    "visa_note",
    "safety_note"
  ],
  regions: [
    "id",
    "country_id",
    "name",
    "slug",
    "local_name",
    "type",
    "code",
    "capital",
    "latitude",
    "longitude",
    "short_description",
    "image_url",
    "map_geojson_url"
  ],
  cities: [
    "id",
    "country_id",
    "region_id",
    "name",
    "slug",
    "latitude",
    "longitude",
    "short_description",
    "best_for"
  ],
  places: [
    "id",
    "country_id",
    "region_id",
    "city_id",
    "name",
    "slug",
    "category",
    "latitude",
    "longitude",
    "image_url",
    "short_description",
    "opening_hours",
    "ticket_price",
    "estimated_duration",
    "best_time_to_visit",
    "address",
    "rating",
    "review_count",
    "google_place_id",
    "website_url",
    "phone"
  ],
  recommendations: [
    "id",
    "title",
    "slug",
    "type",
    "country_id",
    "region_id",
    "city_id",
    "place_id",
    "summary",
    "rank",
    "is_featured"
  ],
  itinerary_templates: [
    "id",
    "country_id",
    "region_id",
    "city_id",
    "title",
    "slug",
    "days",
    "budget_type",
    "travel_style",
    "plan_json"
  ],
  local_tips: [
    "id",
    "country_id",
    "region_id",
    "city_id",
    "place_id",
    "title",
    "tip",
    "category",
    "is_published"
  ],
  scrape_jobs: [
    "id",
    "source_name",
    "source_url",
    "target_type",
    "target_country_id",
    "target_region_id",
    "target_city_id",
    "status",
    "total_found",
    "total_saved",
    "error_message"
  ],
  scraped_sources: [
    "id",
    "source_url",
    "source_name",
    "content_hash",
    "entity_type",
    "entity_id",
    "confidence_score",
    "needs_verification"
  ],
  content_drafts: [
    "id",
    "scrape_job_id",
    "entity_type",
    "draft_json",
    "source_url",
    "confidence_score",
    "needs_verification",
    "status",
    "review_note"
  ],
  favorites: [
    "id",
    "user_id",
    "session_id",
    "place_id",
    "note"
  ],
  travel_plans: [
    "id",
    "user_id",
    "session_id",
    "title",
    "country_id",
    "region_id",
    "city_id",
    "start_date",
    "end_date",
    "days",
    "budget_type",
    "travel_style",
    "status",
    "share_slug",
    "is_public"
  ],
  travel_plan_items: [
    "id",
    "plan_id",
    "place_id",
    "day_number",
    "start_time",
    "end_time",
    "title",
    "description",
    "address",
    "latitude",
    "longitude",
    "sort_order"
  ]
};

const resourceOrder: Record<ResourceName, string> = {
  countries: "name ASC",
  regions: "country_id ASC, name ASC",
  cities: "name ASC",
  places: "name ASC",
  recommendations: "rank ASC, title ASC",
  itinerary_templates: "days ASC, title ASC",
  local_tips: "created_at DESC, title ASC",
  scrape_jobs: "created_at DESC",
  scraped_sources: "created_at DESC",
  content_drafts: "created_at DESC",
  favorites: "created_at DESC",
  travel_plans: "created_at DESC",
  travel_plan_items: "day_number ASC, sort_order ASC, title ASC"
};

export function toResourceName(resource: string): ResourceName | null {
  const normalized = resource.replace(/-/g, "_");
  if (normalized === "itineraries") {
    return "itinerary_templates";
  }
  if (normalized === "local_tips") {
    return "local_tips";
  }
  if (normalized === "drafts") {
    return "content_drafts";
  }
  if (normalized === "jobs") {
    return "scrape_jobs";
  }
  if (
    normalized === "countries" ||
    normalized === "regions" ||
    normalized === "cities" ||
    normalized === "places" ||
    normalized === "recommendations" ||
    normalized === "itinerary_templates" ||
    normalized === "scrape_jobs" ||
    normalized === "scraped_sources" ||
    normalized === "content_drafts" ||
    normalized === "favorites" ||
    normalized === "travel_plans" ||
    normalized === "travel_plan_items"
  ) {
    return normalized;
  }

  return null;
}

async function getD1Binding(): Promise<D1DatabaseLike | undefined> {
  try {
    const mod = (await import("@opennextjs/cloudflare")) as unknown as {
      getCloudflareContext?: (...args: unknown[]) => unknown;
    };

    const contextValue = mod.getCloudflareContext?.({ async: true });
    const context =
      contextValue &&
      typeof (contextValue as Promise<unknown>).then === "function"
        ? await contextValue
        : contextValue;

    return (context as { env?: DbEnv } | undefined)?.env?.DB;
  } catch {
    return undefined;
  }
}

function asRecord(value: unknown) {
  return (value ?? {}) as Record<string, unknown>;
}

function cleanValue(key: string, value: unknown) {
  if (
    key === "latitude" ||
    key === "longitude" ||
    key === "rank" ||
    key === "is_featured" ||
    key === "is_published" ||
    key === "days" ||
    key === "total_found" ||
    key === "total_saved" ||
    key === "needs_verification" ||
    key === "review_count" ||
    key === "is_public" ||
    key === "day_number" ||
    key === "sort_order"
  ) {
    if (key === "latitude" || key === "longitude") {
      return numberOrNull(value);
    }

    return integerOrZero(value);
  }

  if (key === "rating" || key === "confidence_score") {
    return numberOrNull(value);
  }

  if (value === "") {
    return null;
  }

  return typeof value === "string" ? value.trim() : value;
}

function normalizeForResource(
  resource: ResourceName,
  payload: Record<string, unknown>,
  existing?: Record<string, unknown>
) {
  const fields = tableFields[resource];
  const data: Record<string, unknown> = {};

  for (const field of fields) {
    if (field in payload) {
      data[field] = cleanValue(field, payload[field]);
    }
  }

  const titleSource =
    requiredString(data.name) ||
    requiredString(data.title) ||
    requiredString(existing?.name) ||
    requiredString(existing?.title) ||
    resource.slice(0, -1);

  if (!requiredString(data.slug) && ("slug" in data || !existing)) {
    data.slug = slugify(titleSource);
  }

  if (!requiredString(data.id) && !existing) {
    data.id = `${resource.replace("_templates", "").replace("_tips", "-tip")}-${slugify(
      titleSource
    )}-${crypto.randomUUID().slice(0, 8)}`;
  }

  if (resource === "countries") {
    data.name = requiredString(data.name, requiredString(existing?.name));
  }
  if (resource === "regions") {
    data.name = requiredString(data.name, requiredString(existing?.name));
    data.country_id = requiredString(
      data.country_id,
      requiredString(existing?.country_id)
    );
    data.type = requiredString(data.type, requiredString(existing?.type, "region"));
  }
  if (resource === "cities") {
    data.name = requiredString(data.name, requiredString(existing?.name));
    data.country_id = requiredString(
      data.country_id,
      requiredString(existing?.country_id)
    );
  }
  if (resource === "places") {
    data.name = requiredString(data.name, requiredString(existing?.name));
    data.category = requiredString(
      data.category,
      requiredString(existing?.category, "place")
    );
    data.country_id = requiredString(
      data.country_id,
      requiredString(existing?.country_id)
    );
  }
  if (resource === "recommendations") {
    data.title = requiredString(data.title, requiredString(existing?.title));
    data.type = requiredString(data.type, requiredString(existing?.type, "list"));
  }
  if (resource === "itinerary_templates") {
    data.title = requiredString(data.title, requiredString(existing?.title));
    data.days = integerOrZero(data.days ?? existing?.days ?? 1) || 1;
    data.plan_json = requiredString(
      data.plan_json,
      requiredString(existing?.plan_json, "[]")
    );
  }
  if (resource === "local_tips") {
    data.title = requiredString(data.title, requiredString(existing?.title));
    data.tip = requiredString(data.tip, requiredString(existing?.tip));
  }
  if (resource === "scrape_jobs") {
    data.target_type = requiredString(
      data.target_type,
      requiredString(existing?.target_type, "place")
    );
    data.status = requiredString(data.status, requiredString(existing?.status, "pending"));
    data.total_found = integerOrZero(data.total_found ?? existing?.total_found ?? 0);
    data.total_saved = integerOrZero(data.total_saved ?? existing?.total_saved ?? 0);
  }
  if (resource === "scraped_sources") {
    data.source_url = requiredString(
      data.source_url,
      requiredString(existing?.source_url)
    );
  }
  if (resource === "content_drafts") {
    data.entity_type = requiredString(
      data.entity_type,
      requiredString(existing?.entity_type, "place")
    );
    data.draft_json = requiredString(
      data.draft_json,
      requiredString(existing?.draft_json, "{}")
    );
    data.status = requiredString(data.status, requiredString(existing?.status, "draft"));
  }
  if (resource === "favorites") {
    data.place_id = requiredString(data.place_id, requiredString(existing?.place_id));
  }
  if (resource === "travel_plans") {
    data.title = requiredString(data.title, requiredString(existing?.title, "Travel plan"));
    data.days = integerOrZero(data.days ?? existing?.days ?? 1) || 1;
    data.status = requiredString(data.status, requiredString(existing?.status, "draft"));
    data.is_public = integerOrZero(data.is_public ?? existing?.is_public ?? 0);
  }
  if (resource === "travel_plan_items") {
    data.plan_id = requiredString(data.plan_id, requiredString(existing?.plan_id));
    data.title = requiredString(data.title, requiredString(existing?.title, "Plan item"));
    data.day_number = integerOrZero(data.day_number ?? existing?.day_number ?? 1) || 1;
    data.sort_order = integerOrZero(data.sort_order ?? existing?.sort_order ?? 0);
  }

  return data;
}

async function allFromD1<T>(resource: ResourceName) {
  const db = await getD1Binding();
  if (!db) {
    return null;
  }

  try {
    const rows = await db
      .prepare(`SELECT * FROM ${resource} ORDER BY ${resourceOrder[resource]}`)
      .all<T>();

    return rows.results ?? [];
  } catch {
    return null;
  }
}

async function firstFromD1<T>(
  resource: ResourceName,
  column: "id" | "slug",
  value: string
) {
  const db = await getD1Binding();
  if (!db) {
    return null;
  }

  try {
    return await db
      .prepare(`SELECT * FROM ${resource} WHERE ${column} = ? LIMIT 1`)
      .bind(value)
      .first<T>();
  } catch {
    return null;
  }
}

export async function listResource<T>(resource: ResourceName): Promise<T[]> {
  const d1Rows = await allFromD1<T>(resource);
  if (d1Rows) {
    return d1Rows;
  }

  return [...(getMemoryStore()[resource] as T[])];
}

export async function getResourceById<T>(
  resource: ResourceName,
  id: string
): Promise<T | null> {
  const d1Row = await firstFromD1<T>(resource, "id", id);
  if (d1Row) {
    return d1Row;
  }

  const rows = getMemoryStore()[resource] as Array<{ id: string }>;
  return (rows.find((row) => row.id === id) as T | undefined) ?? null;
}

async function getResourceBySlug<T>(
  resource: ResourceName,
  slug: string
): Promise<T | null> {
  const d1Row = await firstFromD1<T>(resource, "slug", slug);
  if (d1Row) {
    return d1Row;
  }

  const rows = getMemoryStore()[resource] as Array<{ slug: string }>;
  return (rows.find((row) => row.slug === slug) as T | undefined) ?? null;
}

export async function createResource<T>(
  resource: ResourceName,
  payload: Record<string, unknown>
): Promise<T> {
  const data = normalizeForResource(resource, asRecord(payload));
  const db = await getD1Binding();

  if (db) {
    try {
      const columns = tableFields[resource].filter((field) => field in data);
      const placeholders = columns.map(() => "?").join(", ");
      await db
        .prepare(
          `INSERT INTO ${resource} (${columns.join(", ")}) VALUES (${placeholders})`
        )
        .bind(...columns.map((column) => data[column] ?? null))
        .run();
      return (await getResourceById<T>(resource, String(data.id))) as T;
    } catch {
      // Fall back to the in-memory store when local D1 exists but is not migrated.
    }
  }

  const store = getMemoryStore();
  (store[resource] as Array<Record<string, unknown>>).push(data);
  return data as T;
}

export async function updateResource<T>(
  resource: ResourceName,
  id: string,
  payload: Record<string, unknown>
): Promise<T | null> {
  const existing = (await getResourceById<Record<string, unknown>>(
    resource,
    id
  )) as Record<string, unknown> | null;

  if (!existing) {
    return null;
  }

  const normalized = normalizeForResource(resource, asRecord(payload), existing);
  const data = Object.fromEntries(
    Object.entries(normalized).filter(([key]) => key !== "id")
  );
  const db = await getD1Binding();

  if (db) {
    try {
      const columns = Object.keys(data).filter((field) =>
        tableFields[resource].includes(field)
      );
      if (columns.length) {
        await db
          .prepare(
            `UPDATE ${resource} SET ${columns
              .map((column) => `${column} = ?`)
              .join(", ")}, updated_at = CURRENT_TIMESTAMP WHERE id = ?`
          )
          .bind(...columns.map((column) => data[column] ?? null), id)
          .run();
      }

      return getResourceById<T>(resource, id);
    } catch {
      // Fall back to the in-memory store when local D1 exists but is not migrated.
    }
  }

  const store = getMemoryStore();
  const rows = store[resource] as Array<Record<string, unknown>>;
  const index = rows.findIndex((row) => row.id === id);
  rows[index] = {
    ...rows[index],
    ...data,
    updated_at: new Date().toISOString()
  };

  return rows[index] as T;
}

export async function deleteResource(resource: ResourceName, id: string) {
  const db = await getD1Binding();
  if (db) {
    try {
      await db.prepare(`DELETE FROM ${resource} WHERE id = ?`).bind(id).run();
      return true;
    } catch {
      // Fall back to the in-memory store when local D1 exists but is not migrated.
    }
  }

  const store = getMemoryStore();
  const rows = store[resource] as Array<{ id: string }>;
  const index = rows.findIndex((row) => row.id === id);
  if (index >= 0) {
    rows.splice(index, 1);
    return true;
  }

  return false;
}

export async function getCountries() {
  return listResource<Country>("countries");
}

export async function getCities() {
  return listResource<City>("cities");
}

export async function getRegions() {
  return listResource<Region>("regions");
}

export async function getPlaces() {
  return listResource<Place>("places");
}

export async function getRecommendations() {
  return listResource<Recommendation>("recommendations");
}

export async function getItineraryTemplates() {
  return listResource<ItineraryTemplate>("itinerary_templates");
}

export async function getLocalTips() {
  return listResource<LocalTip>("local_tips");
}

export async function getScrapeJobs() {
  return listResource<ScrapeJob>("scrape_jobs");
}

export async function getContentDrafts() {
  return listResource<ContentDraft>("content_drafts");
}

export async function getScrapedSources() {
  return listResource<ScrapedSource>("scraped_sources");
}

export async function getFavorites() {
  return listResource<Favorite>("favorites");
}

export async function getTravelPlans() {
  return listResource<TravelPlan>("travel_plans");
}

export async function getTravelPlanItems() {
  return listResource<TravelPlanItem>("travel_plan_items");
}

export async function getCountryBySlug(slug: string) {
  return getResourceBySlug<Country>("countries", slug);
}

export async function getCityBySlug(slug: string) {
  return getResourceBySlug<City>("cities", slug);
}

export async function getRegionBySlug(slug: string) {
  return getResourceBySlug<Region>("regions", slug);
}

export async function getPlaceBySlug(slug: string) {
  return getResourceBySlug<Place>("places", slug);
}

export async function getCitiesByCountry(countryId: string) {
  const cities = await getCities();
  return cities.filter((city) => city.country_id === countryId);
}

export async function getRegionsByCountry(countryId: string) {
  const regions = await getRegions();
  return regions.filter((region) => region.country_id === countryId);
}

export async function getCitiesByRegion(regionId: string) {
  const cities = await getCities();
  return cities.filter((city) => city.region_id === regionId);
}

export async function getPlacesByCountry(countryId: string) {
  const places = await getPlaces();
  return places.filter((place) => place.country_id === countryId);
}

export async function getPlacesByRegion(regionId: string) {
  const places = await getPlaces();
  return places.filter((place) => place.region_id === regionId);
}

export async function getPlacesByCity(cityId: string) {
  const places = await getPlaces();
  return places.filter((place) => place.city_id === cityId);
}

export async function getTipsByCountry(countryId: string, includeDrafts = false) {
  const tips = await getLocalTips();
  return tips.filter(
    (tip) =>
      tip.country_id === countryId && (includeDrafts || tip.is_published === 1)
  );
}

export async function getTipsByRegion(regionId: string, includeDrafts = false) {
  const tips = await getLocalTips();
  return tips.filter(
    (tip) => tip.region_id === regionId && (includeDrafts || tip.is_published === 1)
  );
}

export async function getRecommendationsForCountry(countryId: string) {
  const recommendations = await getRecommendations();
  return recommendations
    .filter((item) => item.country_id === countryId || item.is_featured === 1)
    .sort((a, b) => (a.rank ?? 0) - (b.rank ?? 0));
}

export async function getRecommendationsForRegion(regionId: string) {
  const recommendations = await getRecommendations();
  return recommendations
    .filter((item) => item.region_id === regionId || item.is_featured === 1)
    .sort((a, b) => (a.rank ?? 0) - (b.rank ?? 0));
}

export async function getTemplatesForCountry(countryId: string) {
  const templates = await getItineraryTemplates();
  return templates.filter((template) => template.country_id === countryId);
}

export async function getTemplatesForRegion(regionId: string) {
  const templates = await getItineraryTemplates();
  return templates.filter((template) => template.region_id === regionId);
}

export async function getTemplatesForCity(cityId: string) {
  const templates = await getItineraryTemplates();
  return templates.filter((template) => template.city_id === cityId);
}

export async function getFavoritesBySession(sessionId: string) {
  const favorites = await getFavorites();
  return favorites.filter((favorite) => favorite.session_id === sessionId);
}

export async function getPlansBySession(sessionId: string) {
  const plans = await getTravelPlans();
  return plans.filter((plan) => plan.session_id === sessionId);
}

export async function getPlanById(id: string) {
  return getResourceById<TravelPlan>("travel_plans", id);
}

export async function getPlanByShareSlug(shareSlug: string) {
  const plans = await getTravelPlans();
  return plans.find((plan) => plan.share_slug === shareSlug) ?? null;
}

export async function getPlanItems(planId: string) {
  const items = await getTravelPlanItems();
  return items.filter((item) => item.plan_id === planId);
}

export async function getDashboardStats() {
  const [countries, regions, cities, places, recommendations, tips, jobs, drafts] = await Promise.all([
    getCountries(),
    getRegions(),
    getCities(),
    getPlaces(),
    getRecommendations(),
    getLocalTips(),
    getScrapeJobs(),
    getContentDrafts()
  ]);

  return {
    countries: countries.length,
    regions: regions.length,
    cities: cities.length,
    places: places.length,
    recommendations: recommendations.length,
    scrapeJobs: jobs.length,
    reviewDrafts: drafts.filter((draft) => draft.status === "draft").length,
    draftTips: tips.filter((tip) => tip.is_published !== 1).length,
    publishedTips: tips.filter((tip) => tip.is_published === 1).length
  };
}

export async function getFullStore(): Promise<TravelStore> {
  const [
    countries,
    regions,
    cities,
    places,
    recommendations,
    itinerary_templates,
    local_tips,
    scrape_jobs,
    scraped_sources,
    content_drafts,
    favorites,
    travel_plans,
    travel_plan_items
  ] = await Promise.all([
    getCountries(),
    getRegions(),
    getCities(),
    getPlaces(),
    getRecommendations(),
    getItineraryTemplates(),
    getLocalTips(),
    getScrapeJobs(),
    getScrapedSources(),
    getContentDrafts(),
    getFavorites(),
    getTravelPlans(),
    getTravelPlanItems()
  ]);

  return {
    countries,
    regions,
    cities,
    places,
    recommendations,
    itinerary_templates,
    local_tips,
    scrape_jobs,
    scraped_sources,
    content_drafts,
    favorites,
    travel_plans,
    travel_plan_items
  };
}
