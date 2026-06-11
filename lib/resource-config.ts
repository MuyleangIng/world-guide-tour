import type { ResourceName } from "@/lib/types";

export type AdminResourceSlug =
  | "countries"
  | "regions"
  | "cities"
  | "places"
  | "recommendations"
  | "itineraries"
  | "local-tips";

export type AdminField = {
  name: string;
  label: string;
  type?: "text" | "textarea" | "number" | "select";
  required?: boolean;
  optionsKey?: "countries" | "regions" | "cities" | "places";
  placeholder?: string;
};

export type AdminResourceConfig = {
  slug: AdminResourceSlug;
  table: ResourceName;
  title: string;
  description: string;
  primaryLabel: string;
  fields: AdminField[];
  columns: string[];
};

export const adminResourceConfigs: Record<
  AdminResourceSlug,
  AdminResourceConfig
> = {
  countries: {
    slug: "countries",
    table: "countries",
    title: "Countries",
    description: "Create and edit country travel guides.",
    primaryLabel: "name",
    columns: ["name", "capital", "currency", "timezone"],
    fields: [
      { name: "name", label: "Name", required: true },
      { name: "slug", label: "Slug" },
      { name: "code", label: "Code" },
      { name: "flag_emoji", label: "Flag or code" },
      { name: "capital", label: "Capital" },
      { name: "currency", label: "Currency" },
      { name: "language", label: "Language" },
      { name: "timezone", label: "Timezone" },
      {
        name: "short_description",
        label: "Short description",
        type: "textarea"
      },
      { name: "best_season", label: "Best season" },
      { name: "visa_note", label: "Visa note", type: "textarea" },
      { name: "safety_note", label: "Safety note", type: "textarea" }
    ]
  },
  regions: {
    slug: "regions",
    table: "regions",
    title: "Regions",
    description: "Manage provinces, states, prefectures, and other country divisions.",
    primaryLabel: "name",
    columns: ["name", "country_id", "type", "capital"],
    fields: [
      {
        name: "country_id",
        label: "Country",
        type: "select",
        optionsKey: "countries",
        required: true
      },
      { name: "name", label: "Name", required: true },
      { name: "slug", label: "Slug" },
      { name: "local_name", label: "Local name" },
      { name: "type", label: "Type" },
      { name: "code", label: "Code" },
      { name: "capital", label: "Capital" },
      { name: "latitude", label: "Latitude", type: "number" },
      { name: "longitude", label: "Longitude", type: "number" },
      {
        name: "short_description",
        label: "Short description",
        type: "textarea"
      },
      { name: "image_url", label: "Image URL" },
      { name: "map_geojson_url", label: "Map GeoJSON URL" }
    ]
  },
  cities: {
    slug: "cities",
    table: "cities",
    title: "Cities",
    description: "Manage cities connected to countries.",
    primaryLabel: "name",
    columns: ["name", "country_id", "best_for", "latitude"],
    fields: [
      {
        name: "country_id",
        label: "Country",
        type: "select",
        optionsKey: "countries",
        required: true
      },
      {
        name: "region_id",
        label: "Region",
        type: "select",
        optionsKey: "regions"
      },
      { name: "name", label: "Name", required: true },
      { name: "slug", label: "Slug" },
      { name: "latitude", label: "Latitude", type: "number" },
      { name: "longitude", label: "Longitude", type: "number" },
      {
        name: "short_description",
        label: "Short description",
        type: "textarea"
      },
      { name: "best_for", label: "Best for" }
    ]
  },
  places: {
    slug: "places",
    table: "places",
    title: "Places",
    description: "Manage tourist places, map coordinates, and visit details.",
    primaryLabel: "name",
    columns: ["name", "category", "city_id", "ticket_price"],
    fields: [
      {
        name: "country_id",
        label: "Country",
        type: "select",
        optionsKey: "countries",
        required: true
      },
      {
        name: "city_id",
        label: "City",
        type: "select",
        optionsKey: "cities"
      },
      {
        name: "region_id",
        label: "Region",
        type: "select",
        optionsKey: "regions"
      },
      { name: "name", label: "Name", required: true },
      { name: "slug", label: "Slug" },
      { name: "category", label: "Category", required: true },
      { name: "latitude", label: "Latitude", type: "number" },
      { name: "longitude", label: "Longitude", type: "number" },
      { name: "image_url", label: "Image URL" },
      {
        name: "short_description",
        label: "Short description",
        type: "textarea"
      },
      { name: "opening_hours", label: "Opening hours" },
      { name: "ticket_price", label: "Ticket price" },
      { name: "estimated_duration", label: "Estimated duration" },
      { name: "best_time_to_visit", label: "Best time to visit" },
      { name: "address", label: "Address", type: "textarea" }
    ]
  },
  recommendations: {
    slug: "recommendations",
    table: "recommendations",
    title: "Recommendations",
    description: "Rank recommendation lists shown across the public site.",
    primaryLabel: "title",
    columns: ["title", "type", "rank", "is_featured"],
    fields: [
      { name: "title", label: "Title", required: true },
      { name: "slug", label: "Slug" },
      { name: "type", label: "Type", required: true },
      {
        name: "country_id",
        label: "Country",
        type: "select",
        optionsKey: "countries"
      },
      { name: "region_id", label: "Region", type: "select", optionsKey: "regions" },
      { name: "city_id", label: "City", type: "select", optionsKey: "cities" },
      { name: "place_id", label: "Place", type: "select", optionsKey: "places" },
      { name: "summary", label: "Summary", type: "textarea" },
      { name: "rank", label: "Rank", type: "number" },
      {
        name: "is_featured",
        label: "Featured",
        type: "select",
        optionsKey: undefined
      }
    ]
  },
  itineraries: {
    slug: "itineraries",
    table: "itinerary_templates",
    title: "Itineraries",
    description: "Manage day-by-day planner templates.",
    primaryLabel: "title",
    columns: ["title", "days", "budget_type", "travel_style"],
    fields: [
      {
        name: "country_id",
        label: "Country",
        type: "select",
        optionsKey: "countries"
      },
      { name: "region_id", label: "Region", type: "select", optionsKey: "regions" },
      { name: "city_id", label: "City", type: "select", optionsKey: "cities" },
      { name: "title", label: "Title", required: true },
      { name: "slug", label: "Slug" },
      { name: "days", label: "Days", type: "number", required: true },
      { name: "budget_type", label: "Budget type" },
      { name: "travel_style", label: "Travel style" },
      {
        name: "plan_json",
        label: "Plan JSON",
        type: "textarea",
        required: true,
        placeholder:
          "[{\"day\":1,\"morning\":\"...\",\"afternoon\":\"...\",\"evening\":\"...\"}]"
      }
    ]
  },
  "local-tips": {
    slug: "local-tips",
    table: "local_tips",
    title: "Local Tips",
    description: "Create and publish local travel notes.",
    primaryLabel: "title",
    columns: ["title", "category", "is_published", "country_id"],
    fields: [
      {
        name: "country_id",
        label: "Country",
        type: "select",
        optionsKey: "countries"
      },
      { name: "region_id", label: "Region", type: "select", optionsKey: "regions" },
      { name: "city_id", label: "City", type: "select", optionsKey: "cities" },
      { name: "place_id", label: "Place", type: "select", optionsKey: "places" },
      { name: "title", label: "Title", required: true },
      { name: "tip", label: "Tip", type: "textarea", required: true },
      { name: "category", label: "Category" },
      {
        name: "is_published",
        label: "Published",
        type: "select",
        optionsKey: undefined
      }
    ]
  }
};

export function getAdminResourceConfig(slug: string) {
  return adminResourceConfigs[slug as AdminResourceSlug] ?? null;
}
