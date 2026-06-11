CREATE TABLE IF NOT EXISTS users (
  id TEXT PRIMARY KEY,
  email TEXT UNIQUE,
  name TEXT,
  avatar_url TEXT,
  provider TEXT DEFAULT 'local',
  provider_id TEXT,
  created_at TEXT DEFAULT CURRENT_TIMESTAMP,
  updated_at TEXT DEFAULT CURRENT_TIMESTAMP
);

CREATE TABLE IF NOT EXISTS favorites (
  id TEXT PRIMARY KEY,
  user_id TEXT,
  session_id TEXT,
  place_id TEXT NOT NULL,
  note TEXT,
  created_at TEXT DEFAULT CURRENT_TIMESTAMP,
  FOREIGN KEY (user_id) REFERENCES users(id),
  FOREIGN KEY (place_id) REFERENCES places(id)
);

CREATE INDEX IF NOT EXISTS idx_favorites_user ON favorites(user_id);
CREATE INDEX IF NOT EXISTS idx_favorites_session ON favorites(session_id);

CREATE TABLE IF NOT EXISTS travel_plans (
  id TEXT PRIMARY KEY,
  user_id TEXT,
  session_id TEXT,
  title TEXT NOT NULL,
  country_id TEXT,
  region_id TEXT,
  city_id TEXT,
  start_date TEXT,
  end_date TEXT,
  days INTEGER DEFAULT 1,
  budget_type TEXT,
  travel_style TEXT,
  status TEXT DEFAULT 'draft',
  share_slug TEXT UNIQUE,
  is_public INTEGER DEFAULT 0,
  created_at TEXT DEFAULT CURRENT_TIMESTAMP,
  updated_at TEXT DEFAULT CURRENT_TIMESTAMP,
  FOREIGN KEY (user_id) REFERENCES users(id)
);

CREATE TABLE IF NOT EXISTS travel_plan_items (
  id TEXT PRIMARY KEY,
  plan_id TEXT NOT NULL,
  place_id TEXT,
  day_number INTEGER DEFAULT 1,
  start_time TEXT,
  end_time TEXT,
  title TEXT NOT NULL,
  description TEXT,
  address TEXT,
  latitude REAL,
  longitude REAL,
  sort_order INTEGER DEFAULT 0,
  created_at TEXT DEFAULT CURRENT_TIMESTAMP,
  updated_at TEXT DEFAULT CURRENT_TIMESTAMP,
  FOREIGN KEY (plan_id) REFERENCES travel_plans(id),
  FOREIGN KEY (place_id) REFERENCES places(id)
);

CREATE INDEX IF NOT EXISTS idx_plan_items_plan ON travel_plan_items(plan_id);
CREATE INDEX IF NOT EXISTS idx_plans_session ON travel_plans(session_id);
CREATE INDEX IF NOT EXISTS idx_plans_share_slug ON travel_plans(share_slug);

ALTER TABLE places ADD COLUMN rating REAL;
ALTER TABLE places ADD COLUMN review_count INTEGER;
ALTER TABLE places ADD COLUMN google_place_id TEXT;
ALTER TABLE places ADD COLUMN website_url TEXT;
ALTER TABLE places ADD COLUMN phone TEXT;
