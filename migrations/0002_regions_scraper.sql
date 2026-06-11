CREATE TABLE IF NOT EXISTS regions (
  id TEXT PRIMARY KEY,
  country_id TEXT NOT NULL,
  name TEXT NOT NULL,
  slug TEXT NOT NULL,
  local_name TEXT,
  type TEXT DEFAULT 'province',
  code TEXT,
  capital TEXT,
  latitude REAL,
  longitude REAL,
  short_description TEXT,
  image_url TEXT,
  map_geojson_url TEXT,
  created_at TEXT DEFAULT CURRENT_TIMESTAMP,
  updated_at TEXT DEFAULT CURRENT_TIMESTAMP,
  FOREIGN KEY (country_id) REFERENCES countries(id)
);

CREATE UNIQUE INDEX IF NOT EXISTS idx_regions_country_slug
ON regions(country_id, slug);

ALTER TABLE cities ADD COLUMN region_id TEXT;
ALTER TABLE places ADD COLUMN region_id TEXT;
ALTER TABLE recommendations ADD COLUMN region_id TEXT;
ALTER TABLE itinerary_templates ADD COLUMN region_id TEXT;
ALTER TABLE local_tips ADD COLUMN region_id TEXT;

CREATE TABLE IF NOT EXISTS scrape_jobs (
  id TEXT PRIMARY KEY,
  source_name TEXT,
  source_url TEXT,
  target_type TEXT NOT NULL,
  target_country_id TEXT,
  target_region_id TEXT,
  target_city_id TEXT,
  status TEXT DEFAULT 'pending',
  total_found INTEGER DEFAULT 0,
  total_saved INTEGER DEFAULT 0,
  error_message TEXT,
  created_at TEXT DEFAULT CURRENT_TIMESTAMP,
  updated_at TEXT DEFAULT CURRENT_TIMESTAMP
);

CREATE TABLE IF NOT EXISTS scraped_sources (
  id TEXT PRIMARY KEY,
  source_url TEXT NOT NULL,
  source_name TEXT,
  content_hash TEXT,
  entity_type TEXT,
  entity_id TEXT,
  confidence_score REAL DEFAULT 0,
  needs_verification INTEGER DEFAULT 1,
  created_at TEXT DEFAULT CURRENT_TIMESTAMP
);

CREATE TABLE IF NOT EXISTS content_drafts (
  id TEXT PRIMARY KEY,
  scrape_job_id TEXT,
  entity_type TEXT NOT NULL,
  draft_json TEXT NOT NULL,
  source_url TEXT,
  confidence_score REAL DEFAULT 0,
  needs_verification INTEGER DEFAULT 1,
  status TEXT DEFAULT 'draft',
  review_note TEXT,
  created_at TEXT DEFAULT CURRENT_TIMESTAMP,
  updated_at TEXT DEFAULT CURRENT_TIMESTAMP,
  FOREIGN KEY (scrape_job_id) REFERENCES scrape_jobs(id)
);

CREATE INDEX IF NOT EXISTS idx_regions_country_id ON regions(country_id);
CREATE INDEX IF NOT EXISTS idx_cities_region_id ON cities(region_id);
CREATE INDEX IF NOT EXISTS idx_places_region_id ON places(region_id);
CREATE INDEX IF NOT EXISTS idx_drafts_status ON content_drafts(status);
CREATE INDEX IF NOT EXISTS idx_jobs_status ON scrape_jobs(status);
