export type Country = {
  id: string;
  name: string;
  slug: string;
  code?: string | null;
  flag_emoji?: string | null;
  capital?: string | null;
  currency?: string | null;
  language?: string | null;
  timezone?: string | null;
  short_description?: string | null;
  best_season?: string | null;
  visa_note?: string | null;
  safety_note?: string | null;
  city_count?: number;
  place_count?: number;
  created_at?: string;
  updated_at?: string;
};

export type Region = {
  id: string;
  country_id: string;
  name: string;
  slug: string;
  local_name?: string | null;
  type?: string | null;
  code?: string | null;
  capital?: string | null;
  latitude?: number | null;
  longitude?: number | null;
  short_description?: string | null;
  image_url?: string | null;
  map_geojson_url?: string | null;
  created_at?: string;
  updated_at?: string;
};

export type City = {
  id: string;
  country_id: string;
  region_id?: string | null;
  name: string;
  slug: string;
  latitude?: number | null;
  longitude?: number | null;
  short_description?: string | null;
  best_for?: string | null;
  created_at?: string;
  updated_at?: string;
};

export type Place = {
  id: string;
  country_id: string;
  region_id?: string | null;
  city_id?: string | null;
  name: string;
  slug: string;
  category: string;
  latitude?: number | null;
  longitude?: number | null;
  image_url?: string | null;
  short_description?: string | null;
  opening_hours?: string | null;
  ticket_price?: string | null;
  estimated_duration?: string | null;
  best_time_to_visit?: string | null;
  address?: string | null;
  rating?: number | null;
  review_count?: number | null;
  google_place_id?: string | null;
  website_url?: string | null;
  phone?: string | null;
  created_at?: string;
  updated_at?: string;
};

export type Recommendation = {
  id: string;
  title: string;
  slug: string;
  type: string;
  country_id?: string | null;
  region_id?: string | null;
  city_id?: string | null;
  place_id?: string | null;
  summary?: string | null;
  rank?: number;
  is_featured?: number;
  created_at?: string;
  updated_at?: string;
};

export type ItineraryDay = {
  day: number;
  morning: string;
  afternoon: string;
  evening: string;
  notes?: string;
};

export type ItineraryTemplate = {
  id: string;
  country_id?: string | null;
  region_id?: string | null;
  city_id?: string | null;
  title: string;
  slug: string;
  days: number;
  budget_type?: string | null;
  travel_style?: string | null;
  plan_json: string;
  created_at?: string;
  updated_at?: string;
};

export type LocalTip = {
  id: string;
  country_id?: string | null;
  region_id?: string | null;
  city_id?: string | null;
  place_id?: string | null;
  title: string;
  tip: string;
  category?: string | null;
  is_published?: number;
  created_at?: string;
  updated_at?: string;
};

export type ScrapeJob = {
  id: string;
  source_name?: string | null;
  source_url?: string | null;
  target_type: string;
  target_country_id?: string | null;
  target_region_id?: string | null;
  target_city_id?: string | null;
  status?: string | null;
  total_found?: number;
  total_saved?: number;
  error_message?: string | null;
  created_at?: string;
  updated_at?: string;
};

export type ScrapedSource = {
  id: string;
  source_url: string;
  source_name?: string | null;
  content_hash?: string | null;
  entity_type?: string | null;
  entity_id?: string | null;
  confidence_score?: number;
  needs_verification?: number;
  created_at?: string;
};

export type ContentDraft = {
  id: string;
  scrape_job_id?: string | null;
  entity_type: string;
  draft_json: string;
  source_url?: string | null;
  confidence_score?: number;
  needs_verification?: number;
  status?: "draft" | "approved" | "rejected" | "published" | string;
  review_note?: string | null;
  created_at?: string;
  updated_at?: string;
};

export type Favorite = {
  id: string;
  user_id?: string | null;
  session_id?: string | null;
  place_id: string;
  note?: string | null;
  created_at?: string;
};

export type TravelPlan = {
  id: string;
  user_id?: string | null;
  session_id?: string | null;
  title: string;
  country_id?: string | null;
  region_id?: string | null;
  city_id?: string | null;
  start_date?: string | null;
  end_date?: string | null;
  days?: number;
  budget_type?: string | null;
  travel_style?: string | null;
  status?: string | null;
  share_slug?: string | null;
  is_public?: number;
  created_at?: string;
  updated_at?: string;
};

export type TravelPlanItem = {
  id: string;
  plan_id: string;
  place_id?: string | null;
  day_number?: number;
  start_time?: string | null;
  end_time?: string | null;
  title: string;
  description?: string | null;
  address?: string | null;
  latitude?: number | null;
  longitude?: number | null;
  sort_order?: number;
  created_at?: string;
  updated_at?: string;
};

export type AdminUser = {
  id: string;
  email: string;
  password_hash: string;
  role?: string;
  created_at?: string;
};

export type TravelStore = {
  countries: Country[];
  regions: Region[];
  cities: City[];
  places: Place[];
  recommendations: Recommendation[];
  itinerary_templates: ItineraryTemplate[];
  local_tips: LocalTip[];
  scrape_jobs: ScrapeJob[];
  scraped_sources: ScrapedSource[];
  content_drafts: ContentDraft[];
  favorites: Favorite[];
  travel_plans: TravelPlan[];
  travel_plan_items: TravelPlanItem[];
};

export type ResourceName = keyof TravelStore;

export type SearchResult = {
  title: string;
  type: "country" | "region" | "city" | "place" | "recommendation";
  href: string;
  summary?: string | null;
};
