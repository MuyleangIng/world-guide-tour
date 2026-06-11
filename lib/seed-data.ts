import type {
  City,
  Country,
  ItineraryDay,
  ItineraryTemplate,
  LocalTip,
  Place,
  Region,
  Recommendation,
  TravelStore
} from "@/lib/types";

function plan(days: ItineraryDay[]) {
  return JSON.stringify(days);
}

export const countries: Country[] = [
  {
    id: "country-kh",
    name: "Cambodia",
    slug: "cambodia",
    code: "KH",
    flag_emoji: "KH",
    capital: "Phnom Penh",
    currency: "KHR / USD",
    language: "Khmer",
    timezone: "Asia/Phnom_Penh",
    short_description:
      "Cambodia is known for Angkor Wat, Khmer history, warm local life, riverside cities, and temple journeys.",
    best_season: "November to February",
    visa_note:
      "Many travelers can apply for an eVisa or visa on arrival. Check official rules before travel.",
    safety_note:
      "Generally friendly for tourists. Keep belongings close in busy markets and transport areas."
  },
  {
    id: "country-kr",
    name: "South Korea",
    slug: "south-korea",
    code: "KR",
    flag_emoji: "KR",
    capital: "Seoul",
    currency: "KRW",
    language: "Korean",
    timezone: "Asia/Seoul",
    short_description:
      "South Korea blends fast cities, mountains, coastal food, pop culture, palaces, and excellent transit.",
    best_season: "April to June and September to November",
    visa_note:
      "Visa-free entry or K-ETA rules depend on nationality and current policy. Confirm before booking.",
    safety_note:
      "Very safe for most travelers. Watch late-night transport timing and local emergency alerts."
  },
  {
    id: "country-jp",
    name: "Japan",
    slug: "japan",
    code: "JP",
    flag_emoji: "JP",
    capital: "Tokyo",
    currency: "JPY",
    language: "Japanese",
    timezone: "Asia/Tokyo",
    short_description:
      "Japan offers efficient trains, layered city life, temples, food streets, gardens, anime culture, and nature.",
    best_season: "March to May and October to November",
    visa_note:
      "Many travelers can enter visa-free for short stays, but rules vary by passport and purpose.",
    safety_note:
      "Very safe overall. Follow local etiquette and monitor weather alerts during typhoon season."
  }
];

export const regions: Region[] = [
  {
    id: "region-kh-banteay-meanchey",
    country_id: "country-kh",
    name: "Banteay Meanchey",
    slug: "banteay-meanchey",
    type: "province",
    capital: "Serei Saophoan",
    latitude: 13.6673,
    longitude: 102.8975,
    short_description: "A northwest Cambodia province known for border routes, markets, and access toward Angkor-era temple landscapes."
  },
  {
    id: "region-kh-battambang",
    country_id: "country-kh",
    name: "Battambang",
    slug: "battambang",
    type: "province",
    capital: "Battambang",
    latitude: 13.0957,
    longitude: 103.2022,
    short_description: "A riverside province with French-era streets, rice fields, art spaces, caves, and countryside day trips."
  },
  {
    id: "region-kh-kampong-cham",
    country_id: "country-kh",
    name: "Kampong Cham",
    slug: "kampong-cham",
    type: "province",
    capital: "Kampong Cham",
    latitude: 12.0004,
    longitude: 105.4645,
    short_description: "A Mekong province with river islands, temples, rubber plantations, and calm local travel routes."
  },
  {
    id: "region-kh-kampong-chhnang",
    country_id: "country-kh",
    name: "Kampong Chhnang",
    slug: "kampong-chhnang",
    type: "province",
    capital: "Kampong Chhnang",
    latitude: 12.25,
    longitude: 104.6667,
    short_description: "A central province known for pottery villages, Tonle Sap landscapes, and river life."
  },
  {
    id: "region-kh-kampong-speu",
    country_id: "country-kh",
    name: "Kampong Speu",
    slug: "kampong-speu",
    type: "province",
    capital: "Chbar Mon",
    latitude: 11.4533,
    longitude: 104.5209,
    short_description: "A mountain and countryside province west of Phnom Penh with nature routes and local food stops."
  },
  {
    id: "region-kh-kampong-thom",
    country_id: "country-kh",
    name: "Kampong Thom",
    slug: "kampong-thom",
    type: "province",
    capital: "Kampong Thom",
    latitude: 12.7111,
    longitude: 104.8887,
    short_description: "A central province and gateway to Sambor Prei Kuk, older temple complexes, and rural Cambodia."
  },
  {
    id: "region-kh-kampot",
    country_id: "country-kh",
    name: "Kampot",
    slug: "kampot",
    type: "province",
    capital: "Kampot",
    latitude: 10.6104,
    longitude: 104.181,
    short_description: "A relaxed river and mountain province known for pepper farms, Bokor routes, cafes, and coastal access."
  },
  {
    id: "region-kh-kandal",
    country_id: "country-kh",
    name: "Kandal",
    slug: "kandal",
    type: "province",
    capital: "Ta Khmau",
    latitude: 11.4833,
    longitude: 104.95,
    short_description: "A province surrounding Phnom Penh with Mekong villages, silk islands, and quick day trips."
  },
  {
    id: "region-kh-kep",
    country_id: "country-kh",
    name: "Kep",
    slug: "kep",
    type: "province",
    capital: "Kep",
    latitude: 10.4833,
    longitude: 104.3167,
    short_description: "A small coastal province with crab markets, quiet beaches, islands, and national park walks."
  },
  {
    id: "region-kh-koh-kong",
    country_id: "country-kh",
    name: "Koh Kong",
    slug: "koh-kong",
    type: "province",
    capital: "Khemarak Phoumin",
    latitude: 11.6153,
    longitude: 102.9838,
    short_description: "A southwest province with mangroves, Cardamom Mountains, islands, waterfalls, and eco-travel routes."
  },
  {
    id: "region-kh-kratie",
    country_id: "country-kh",
    name: "Kratie",
    slug: "kratie",
    type: "province",
    capital: "Kratie",
    latitude: 12.4881,
    longitude: 106.0188,
    short_description: "A Mekong province known for river sunsets, islands, and dolphin-watching routes."
  },
  {
    id: "region-kh-mondulkiri",
    country_id: "country-kh",
    name: "Mondulkiri",
    slug: "mondulkiri",
    type: "province",
    capital: "Sen Monorom",
    latitude: 12.4558,
    longitude: 107.1881,
    short_description: "A highland province with waterfalls, forests, Indigenous communities, and cooler weather."
  },
  {
    id: "region-kh-oddar-meanchey",
    country_id: "country-kh",
    name: "Oddar Meanchey",
    slug: "oddar-meanchey",
    type: "province",
    capital: "Samraong",
    latitude: 14.1817,
    longitude: 103.5176,
    short_description: "A northern border province with temple landscapes, forest routes, and quieter regional travel."
  },
  {
    id: "region-kh-pailin",
    country_id: "country-kh",
    name: "Pailin",
    slug: "pailin",
    type: "province",
    capital: "Pailin",
    latitude: 12.8489,
    longitude: 102.6093,
    short_description: "A small western province with hills, farms, waterfalls, and borderland history."
  },
  {
    id: "region-kh-phnom-penh",
    country_id: "country-kh",
    name: "Phnom Penh",
    slug: "phnom-penh",
    type: "autonomous municipality",
    capital: "Phnom Penh",
    latitude: 11.5564,
    longitude: 104.9282,
    short_description: "Cambodia's capital municipality, centered on royal landmarks, museums, markets, and riverside neighborhoods."
  },
  {
    id: "region-kh-preah-sihanouk",
    country_id: "country-kh",
    name: "Preah Sihanouk",
    slug: "preah-sihanouk",
    type: "province",
    capital: "Sihanoukville",
    latitude: 10.6253,
    longitude: 103.5234,
    short_description: "A coastal province for beaches, islands, seafood, ports, and ferry access to island stays."
  },
  {
    id: "region-kh-preah-vihear",
    country_id: "country-kh",
    name: "Preah Vihear",
    slug: "preah-vihear",
    type: "province",
    capital: "Preah Vihear",
    latitude: 13.8073,
    longitude: 104.9805,
    short_description: "A northern province known for dramatic temple sites, plateau views, and heritage routes."
  },
  {
    id: "region-kh-pursat",
    country_id: "country-kh",
    name: "Pursat",
    slug: "pursat",
    type: "province",
    capital: "Pursat",
    latitude: 12.5388,
    longitude: 103.9192,
    short_description: "A western province with Cardamom foothills, marble craft, floating villages, and rural routes."
  },
  {
    id: "region-kh-prey-veng",
    country_id: "country-kh",
    name: "Prey Veng",
    slug: "prey-veng",
    type: "province",
    capital: "Prey Veng",
    latitude: 11.4868,
    longitude: 105.3253,
    short_description: "A southeast province with rice fields, river towns, and low-key local travel."
  },
  {
    id: "region-kh-ratanakiri",
    country_id: "country-kh",
    name: "Ratanakiri",
    slug: "ratanakiri",
    type: "province",
    capital: "Banlung",
    latitude: 13.7394,
    longitude: 106.9873,
    short_description: "A northeast highland province with volcanic lakes, waterfalls, forests, and Indigenous culture."
  },
  {
    id: "region-kh-siem-reap",
    country_id: "country-kh",
    name: "Siem Reap",
    slug: "siem-reap",
    type: "province",
    capital: "Siem Reap",
    latitude: 13.3633,
    longitude: 103.8564,
    short_description: "Cambodia's major temple region and gateway to Angkor Wat, ancient Khmer sites, markets, and local food."
  },
  {
    id: "region-kh-stung-treng",
    country_id: "country-kh",
    name: "Stung Treng",
    slug: "stung-treng",
    type: "province",
    capital: "Stung Treng",
    latitude: 13.523,
    longitude: 105.9699,
    short_description: "A northern Mekong province with river islands, wetlands, and routes toward Laos."
  },
  {
    id: "region-kh-svay-rieng",
    country_id: "country-kh",
    name: "Svay Rieng",
    slug: "svay-rieng",
    type: "province",
    capital: "Svay Rieng",
    latitude: 11.0879,
    longitude: 105.7993,
    short_description: "A southeast province with border travel, rice landscapes, and quiet town stops."
  },
  {
    id: "region-kh-takeo",
    country_id: "country-kh",
    name: "Takeo",
    slug: "takeo",
    type: "province",
    capital: "Takeo",
    latitude: 10.9908,
    longitude: 104.784,
    short_description: "A southern province with early Cambodian history, canals, temples, and countryside day trips."
  },
  {
    id: "region-kh-tboung-khmum",
    country_id: "country-kh",
    name: "Tboung Khmum",
    slug: "tboung-khmum",
    type: "province",
    capital: "Suong",
    latitude: 11.8891,
    longitude: 105.876,
    short_description: "An eastern province with plantations, river routes, and local stops between central and border regions."
  },
  {
    id: "region-kr-seoul",
    country_id: "country-kr",
    name: "Seoul",
    slug: "seoul",
    type: "special city",
    capital: "Seoul",
    latitude: 37.5665,
    longitude: 126.978,
    short_description: "South Korea's capital region for palaces, shopping districts, cafes, museums, and transit-friendly city travel."
  },
  {
    id: "region-kr-busan",
    country_id: "country-kr",
    name: "Busan",
    slug: "busan",
    type: "metropolitan city",
    capital: "Busan",
    latitude: 35.1796,
    longitude: 129.0756,
    short_description: "A coastal metropolitan region known for beaches, seafood, hillside villages, and relaxed city energy."
  },
  {
    id: "region-kr-incheon",
    country_id: "country-kr",
    name: "Incheon",
    slug: "incheon",
    type: "metropolitan city",
    capital: "Incheon",
    latitude: 37.4563,
    longitude: 126.7052,
    short_description: "A gateway city region with islands, Chinatown, airport access, and waterfront neighborhoods."
  },
  {
    id: "region-kr-jeju",
    country_id: "country-kr",
    name: "Jeju",
    slug: "jeju",
    type: "special self-governing province",
    capital: "Jeju City",
    latitude: 33.4996,
    longitude: 126.5312,
    short_description: "An island province known for volcanic landscapes, beaches, waterfalls, food, and road trips."
  },
  {
    id: "region-kr-gyeonggi-do",
    country_id: "country-kr",
    name: "Gyeonggi-do",
    slug: "gyeonggi-do",
    type: "province",
    capital: "Suwon",
    latitude: 37.4138,
    longitude: 127.5183,
    short_description: "A province surrounding Seoul with fortress towns, theme parks, nature areas, and day trips."
  },
  {
    id: "region-kr-gangwon-do",
    country_id: "country-kr",
    name: "Gangwon-do",
    slug: "gangwon-do",
    type: "province",
    capital: "Chuncheon",
    latitude: 37.8228,
    longitude: 128.1555,
    short_description: "A mountain and coast province for hiking, snow sports, beaches, and scenic rail trips."
  },
  {
    id: "region-jp-tokyo",
    country_id: "country-jp",
    name: "Tokyo",
    slug: "tokyo",
    type: "metropolis",
    capital: "Tokyo",
    latitude: 35.6762,
    longitude: 139.6503,
    short_description: "Japan's capital metropolis, packed with food, fashion, museums, shopping, anime culture, and neighborhood wandering."
  },
  {
    id: "region-jp-kyoto",
    country_id: "country-jp",
    name: "Kyoto",
    slug: "kyoto",
    type: "prefecture",
    capital: "Kyoto",
    latitude: 35.0116,
    longitude: 135.7681,
    short_description: "A historic prefecture with shrines, temples, gardens, old streets, and seasonal beauty."
  },
  {
    id: "region-jp-osaka",
    country_id: "country-jp",
    name: "Osaka",
    slug: "osaka",
    type: "prefecture",
    capital: "Osaka",
    latitude: 34.6937,
    longitude: 135.5023,
    short_description: "A food-forward prefecture with markets, nightlife, castle history, and easy Kansai rail links."
  },
  {
    id: "region-jp-hokkaido",
    country_id: "country-jp",
    name: "Hokkaido",
    slug: "hokkaido",
    type: "prefecture",
    capital: "Sapporo",
    latitude: 43.2203,
    longitude: 142.8635,
    short_description: "Japan's northern island prefecture for snow, national parks, seafood, flowers, and wide-open road trips."
  },
  {
    id: "region-jp-okinawa",
    country_id: "country-jp",
    name: "Okinawa",
    slug: "okinawa",
    type: "prefecture",
    capital: "Naha",
    latitude: 26.2124,
    longitude: 127.6809,
    short_description: "A subtropical island prefecture with beaches, coral seas, castle history, and distinct local culture."
  },
  {
    id: "region-jp-fukuoka",
    country_id: "country-jp",
    name: "Fukuoka",
    slug: "fukuoka",
    type: "prefecture",
    capital: "Fukuoka",
    latitude: 33.5902,
    longitude: 130.4017,
    short_description: "A Kyushu gateway prefecture known for ramen, shopping, coastal access, shrines, and easy city travel."
  }
];

export const cities: City[] = [
  {
    id: "city-phnom-penh",
    country_id: "country-kh",
    region_id: "region-kh-phnom-penh",
    name: "Phnom Penh",
    slug: "phnom-penh",
    latitude: 11.5564,
    longitude: 104.9282,
    short_description:
      "Cambodia's capital is a riverside city with royal architecture, markets, cafes, and important history.",
    best_for: "history, riverside walks, markets, food"
  },
  {
    id: "city-siem-reap",
    country_id: "country-kh",
    region_id: "region-kh-siem-reap",
    name: "Siem Reap",
    slug: "siem-reap",
    latitude: 13.3633,
    longitude: 103.8564,
    short_description:
      "Siem Reap is the gateway to Angkor Wat and ancient Khmer temples.",
    best_for: "temples, history, culture, food"
  },
  {
    id: "city-seoul",
    country_id: "country-kr",
    region_id: "region-kr-seoul",
    name: "Seoul",
    slug: "seoul",
    latitude: 37.5665,
    longitude: 126.978,
    short_description:
      "Seoul combines palaces, shopping districts, mountain views, cafes, and a fast subway network.",
    best_for: "palaces, shopping, food, nightlife"
  },
  {
    id: "city-busan",
    country_id: "country-kr",
    region_id: "region-kr-busan",
    name: "Busan",
    slug: "busan",
    latitude: 35.1796,
    longitude: 129.0756,
    short_description:
      "Busan is a coastal city known for beaches, seafood, hillside villages, and relaxed city energy.",
    best_for: "beaches, seafood, culture, views"
  },
  {
    id: "city-tokyo",
    country_id: "country-jp",
    region_id: "region-jp-tokyo",
    name: "Tokyo",
    slug: "tokyo",
    latitude: 35.6762,
    longitude: 139.6503,
    short_description:
      "Tokyo is a huge, efficient city for food, fashion, anime, museums, parks, and neighborhood wandering.",
    best_for: "food, anime, shopping, museums"
  },
  {
    id: "city-kyoto",
    country_id: "country-jp",
    region_id: "region-jp-kyoto",
    name: "Kyoto",
    slug: "kyoto",
    latitude: 35.0116,
    longitude: 135.7681,
    short_description:
      "Kyoto is known for shrines, temples, gardens, old streets, and seasonal beauty.",
    best_for: "temples, gardens, culture, walking"
  }
];

export const places: Place[] = [
  {
    id: "place-angkor-wat",
    country_id: "country-kh",
    region_id: "region-kh-siem-reap",
    city_id: "city-siem-reap",
    name: "Angkor Wat",
    slug: "angkor-wat",
    category: "temple",
    latitude: 13.4125,
    longitude: 103.867,
    image_url:
      "https://images.unsplash.com/photo-1599283787923-51b965a58b05?q=80&w=1470&auto=format&fit=crop&ixlib=rb-4.1.0&ixid=M3wxMjA3fDB8MHxwaG90by1wYWdlfHx8fGVufDB8fHx8fA%3D%3D",
    short_description:
      "Angkor Wat is Cambodia's most famous temple and one of the world's great historical sites.",
    opening_hours: "Usually early morning to evening. Confirm before visiting.",
    ticket_price: "Depends on pass type.",
    estimated_duration: "3 to 5 hours",
    best_time_to_visit: "Sunrise or early morning",
    address: "Krong Siem Reap, Cambodia"
  },
  {
    id: "place-royal-palace-phnom-penh",
    country_id: "country-kh",
    region_id: "region-kh-phnom-penh",
    city_id: "city-phnom-penh",
    name: "Royal Palace Phnom Penh",
    slug: "royal-palace-phnom-penh",
    category: "palace",
    latitude: 11.5633,
    longitude: 104.931,
    image_url:
      "https://images.unsplash.com/photo-1598259315267-88e2d5d080f1?auto=format&fit=crop&w=1200&q=80",
    short_description:
      "A central landmark with royal halls, classic Khmer architecture, and the Silver Pagoda area.",
    opening_hours: "Usually daytime with midday closure. Confirm locally.",
    ticket_price: "Paid entry.",
    estimated_duration: "1.5 to 2 hours",
    best_time_to_visit: "Morning",
    address: "Samdach Sothearos Blvd, Phnom Penh"
  },
  {
    id: "place-tuol-sleng",
    country_id: "country-kh",
    region_id: "region-kh-phnom-penh",
    city_id: "city-phnom-penh",
    name: "Tuol Sleng Genocide Museum",
    slug: "tuol-sleng-genocide-museum",
    category: "museum",
    latitude: 11.5494,
    longitude: 104.9176,
    image_url:
      "https://images.unsplash.com/photo-1600508774634-4e11d34730e2?auto=format&fit=crop&w=1200&q=80",
    short_description:
      "A difficult but important museum for understanding Cambodia's recent history.",
    opening_hours: "Usually daytime.",
    ticket_price: "Paid entry.",
    estimated_duration: "1.5 to 2.5 hours",
    best_time_to_visit: "Morning or late afternoon",
    address: "Street 113, Phnom Penh"
  },
  {
    id: "place-n-seoul-tower",
    country_id: "country-kr",
    region_id: "region-kr-seoul",
    city_id: "city-seoul",
    name: "N Seoul Tower",
    slug: "n-seoul-tower",
    category: "viewpoint",
    latitude: 37.5512,
    longitude: 126.9882,
    image_url:
      "https://images.unsplash.com/photo-1538485399081-7c8ed23f6f55?auto=format&fit=crop&w=1200&q=80",
    short_description:
      "A classic Seoul viewpoint on Namsan with skyline views and easy evening plans nearby.",
    opening_hours: "Usually late morning to late evening.",
    ticket_price: "Observation deck ticket varies.",
    estimated_duration: "1.5 to 3 hours",
    best_time_to_visit: "Sunset",
    address: "105 Namsangongwon-gil, Yongsan-gu, Seoul"
  },
  {
    id: "place-gwangalli-beach",
    country_id: "country-kr",
    region_id: "region-kr-busan",
    city_id: "city-busan",
    name: "Gwangalli Beach",
    slug: "gwangalli-beach",
    category: "beach",
    latitude: 35.1532,
    longitude: 129.1187,
    image_url:
      "https://images.unsplash.com/photo-1601621915196-2621bfb0cd6e?auto=format&fit=crop&w=1200&q=80",
    short_description:
      "A popular Busan beach facing Gwangan Bridge, especially good in the evening.",
    opening_hours: "Open public beach area.",
    ticket_price: "Free",
    estimated_duration: "1 to 3 hours",
    best_time_to_visit: "Evening",
    address: "Gwanganhaebyeon-ro, Suyeong-gu, Busan"
  },
  {
    id: "place-gamcheon-culture-village",
    country_id: "country-kr",
    region_id: "region-kr-busan",
    city_id: "city-busan",
    name: "Gamcheon Culture Village",
    slug: "gamcheon-culture-village",
    category: "neighborhood",
    latitude: 35.0975,
    longitude: 129.0106,
    image_url:
      "https://images.unsplash.com/photo-1556745753-b2904692b3cd?auto=format&fit=crop&w=1200&q=80",
    short_description:
      "A hillside village with small galleries, viewpoints, alleys, cafes, and public art.",
    opening_hours: "Neighborhood open; shops vary.",
    ticket_price: "Free",
    estimated_duration: "2 to 3 hours",
    best_time_to_visit: "Morning",
    address: "Gamcheon-dong, Saha-gu, Busan"
  },
  {
    id: "place-shibuya-crossing",
    country_id: "country-jp",
    region_id: "region-jp-tokyo",
    city_id: "city-tokyo",
    name: "Shibuya Crossing",
    slug: "shibuya-crossing",
    category: "landmark",
    latitude: 35.6595,
    longitude: 139.7005,
    image_url:
      "https://images.unsplash.com/photo-1540959733332-eab4deabeeaf?auto=format&fit=crop&w=1200&q=80",
    short_description:
      "Tokyo's famous crossing surrounded by shopping, food, nightlife, and quick transit.",
    opening_hours: "Open public area.",
    ticket_price: "Free",
    estimated_duration: "30 minutes to 2 hours",
    best_time_to_visit: "Evening",
    address: "Shibuya City, Tokyo"
  },
  {
    id: "place-fushimi-inari-shrine",
    country_id: "country-jp",
    region_id: "region-jp-kyoto",
    city_id: "city-kyoto",
    name: "Fushimi Inari Shrine",
    slug: "fushimi-inari-shrine",
    category: "shrine",
    latitude: 34.9671,
    longitude: 135.7727,
    image_url:
      "https://images.unsplash.com/photo-1493976040374-85c8e12f0c0e?auto=format&fit=crop&w=1200&q=80",
    short_description:
      "A Kyoto shrine famous for long paths of torii gates leading up the mountain.",
    opening_hours: "Shrine grounds usually open all day.",
    ticket_price: "Free",
    estimated_duration: "1.5 to 3 hours",
    best_time_to_visit: "Early morning",
    address: "68 Fukakusa Yabunouchicho, Fushimi Ward, Kyoto"
  },
  {
    id: "place-arashiyama-bamboo-grove",
    country_id: "country-jp",
    region_id: "region-jp-kyoto",
    city_id: "city-kyoto",
    name: "Arashiyama Bamboo Grove",
    slug: "arashiyama-bamboo-grove",
    category: "nature",
    latitude: 35.017,
    longitude: 135.6719,
    image_url:
      "https://images.unsplash.com/photo-1526481280693-3bfa7568e0f3?auto=format&fit=crop&w=1200&q=80",
    short_description:
      "A scenic bamboo walking path near temples, river views, cafes, and gardens.",
    opening_hours: "Open public path.",
    ticket_price: "Free",
    estimated_duration: "1 to 2 hours",
    best_time_to_visit: "Early morning",
    address: "Ukyo Ward, Kyoto"
  }
];

export const recommendations: Recommendation[] = [
  {
    id: "rec-first-time-korea",
    title: "South Korea for first-time city travelers",
    slug: "south-korea-first-time-travelers",
    type: "first-time",
    country_id: "country-kr",
    region_id: "region-kr-seoul",
    summary:
      "Easy transit, safe streets, food markets, palaces, cafes, and coastal add-ons make Korea simple to start.",
    rank: 1,
    is_featured: 1
  },
  {
    id: "rec-history-cambodia",
    title: "Cambodia for temple and history trips",
    slug: "cambodia-temple-history-trips",
    type: "history",
    country_id: "country-kh",
    region_id: "region-kh-siem-reap",
    place_id: "place-angkor-wat",
    summary:
      "Build a trip around Angkor Wat, Phnom Penh museums, riverside food, and slow cultural days.",
    rank: 2,
    is_featured: 1
  },
  {
    id: "rec-japan-food-culture",
    title: "Japan for food, trains, and culture",
    slug: "japan-food-trains-culture",
    type: "food",
    country_id: "country-jp",
    region_id: "region-jp-tokyo",
    summary:
      "Tokyo and Kyoto pair dense food neighborhoods with temples, shopping, museums, and rail convenience.",
    rank: 3,
    is_featured: 1
  },
  {
    id: "rec-busan-weekend",
    title: "Busan weekend coast plan",
    slug: "busan-weekend-coast-plan",
    type: "weekend",
    country_id: "country-kr",
    region_id: "region-kr-busan",
    city_id: "city-busan",
    summary:
      "Use Busan for seafood, beaches, village walks, and night views without a complicated schedule.",
    rank: 4,
    is_featured: 0
  }
];

export const itinerary_templates: ItineraryTemplate[] = [
  {
    id: "itinerary-siem-reap-3-days",
    country_id: "country-kh",
    region_id: "region-kh-siem-reap",
    city_id: "city-siem-reap",
    title: "3 Days in Siem Reap",
    slug: "3-days-siem-reap",
    days: 3,
    budget_type: "normal",
    travel_style: "culture",
    plan_json: plan([
      {
        day: 1,
        morning: "Watch sunrise at Angkor Wat and walk the central galleries.",
        afternoon: "Visit Angkor Thom and Bayon, then take a slow cafe break.",
        evening: "Eat near Pub Street and keep the night light."
      },
      {
        day: 2,
        morning: "Explore Ta Prohm before the tour groups peak.",
        afternoon: "Visit a local market and add a museum or craft stop.",
        evening: "Book an Apsara dance dinner or a quiet Khmer restaurant."
      },
      {
        day: 3,
        morning: "Visit Tonle Sap area or a countryside village route.",
        afternoon: "Rest, shop for local crafts, and prepare departure.",
        evening: "Have an easy final dinner near the river."
      }
    ])
  },
  {
    id: "itinerary-phnom-penh-2-days",
    country_id: "country-kh",
    region_id: "region-kh-phnom-penh",
    city_id: "city-phnom-penh",
    title: "2 Days in Phnom Penh",
    slug: "2-days-phnom-penh",
    days: 2,
    budget_type: "budget",
    travel_style: "history",
    plan_json: plan([
      {
        day: 1,
        morning: "Tour the Royal Palace and Silver Pagoda area.",
        afternoon: "Walk the riverside and visit the National Museum area.",
        evening: "Try Khmer dishes near the riverfront."
      },
      {
        day: 2,
        morning: "Visit Tuol Sleng with enough quiet time.",
        afternoon: "Choose a market stop and a cafe break.",
        evening: "Take a sunset walk by the Mekong."
      }
    ])
  },
  {
    id: "itinerary-seoul-3-days",
    country_id: "country-kr",
    region_id: "region-kr-seoul",
    city_id: "city-seoul",
    title: "3 Days in Seoul",
    slug: "3-days-seoul",
    days: 3,
    budget_type: "normal",
    travel_style: "city",
    plan_json: plan([
      {
        day: 1,
        morning: "Visit Gyeongbokgung and Bukchon Hanok Village.",
        afternoon: "Explore Insadong and a traditional tea stop.",
        evening: "Go to N Seoul Tower for sunset views."
      },
      {
        day: 2,
        morning: "Start with cafes and shops in Seongsu or Hongdae.",
        afternoon: "Visit a museum or walk along Cheonggyecheon.",
        evening: "Eat street food at Gwangjang Market."
      },
      {
        day: 3,
        morning: "Walk a city mountain trail or visit a palace garden.",
        afternoon: "Shop in Myeongdong or Gangnam.",
        evening: "Choose barbecue, fried chicken, or a quiet noodle shop."
      }
    ])
  },
  {
    id: "itinerary-busan-2-days",
    country_id: "country-kr",
    region_id: "region-kr-busan",
    city_id: "city-busan",
    title: "2 Days in Busan",
    slug: "2-days-busan",
    days: 2,
    budget_type: "normal",
    travel_style: "coast",
    plan_json: plan([
      {
        day: 1,
        morning: "Walk Gamcheon Culture Village before it gets busy.",
        afternoon: "Eat seafood around Jagalchi and BIFF Square.",
        evening: "Relax at Gwangalli Beach and view Gwangan Bridge."
      },
      {
        day: 2,
        morning: "Visit Haeundae or a coastal temple route.",
        afternoon: "Take a cafe break near the sea.",
        evening: "Return to the beach for a slow final dinner."
      }
    ])
  },
  {
    id: "itinerary-tokyo-3-days",
    country_id: "country-jp",
    region_id: "region-jp-tokyo",
    city_id: "city-tokyo",
    title: "3 Days in Tokyo",
    slug: "3-days-tokyo",
    days: 3,
    budget_type: "normal",
    travel_style: "city",
    plan_json: plan([
      {
        day: 1,
        morning: "Start in Asakusa and visit Senso-ji area.",
        afternoon: "Ride to Ueno or Akihabara depending on interests.",
        evening: "See Shibuya Crossing and eat nearby."
      },
      {
        day: 2,
        morning: "Explore Harajuku and Meiji Shrine.",
        afternoon: "Shop or cafe-hop in Omotesando and Shinjuku.",
        evening: "Choose ramen, izakaya, or night views."
      },
      {
        day: 3,
        morning: "Visit a museum, garden, or Tsukiji food route.",
        afternoon: "Add Ginza, Tokyo Station, or team-free neighborhood time.",
        evening: "Finish with a relaxed dinner near your hotel line."
      }
    ])
  },
  {
    id: "itinerary-kyoto-2-days",
    country_id: "country-jp",
    region_id: "region-jp-kyoto",
    city_id: "city-kyoto",
    title: "2 Days in Kyoto",
    slug: "2-days-kyoto",
    days: 2,
    budget_type: "normal",
    travel_style: "culture",
    plan_json: plan([
      {
        day: 1,
        morning: "Visit Fushimi Inari early and walk part of the torii route.",
        afternoon: "Explore Higashiyama streets and temple stops.",
        evening: "Walk Gion and choose a quiet dinner."
      },
      {
        day: 2,
        morning: "Start at Arashiyama Bamboo Grove before crowds.",
        afternoon: "Visit a garden or riverside cafe.",
        evening: "Return central for food and an easy station connection."
      }
    ])
  }
];

export const local_tips: LocalTip[] = [
  {
    id: "tip-cambodia-cash",
    country_id: "country-kh",
    region_id: "region-kh-phnom-penh",
    title: "Carry small USD and local cash",
    tip: "Small notes help with tuk-tuks, markets, and casual restaurants. Check bills are clean before accepting change.",
    category: "money",
    is_published: 1
  },
  {
    id: "tip-cambodia-temple-clothes",
    country_id: "country-kh",
    region_id: "region-kh-siem-reap",
    place_id: "place-angkor-wat",
    title: "Dress modestly for temples",
    tip: "Cover shoulders and knees for major temple sites, and bring water for long outdoor walks.",
    category: "culture",
    is_published: 1
  },
  {
    id: "tip-cambodia-tuktuk",
    country_id: "country-kh",
    region_id: "region-kh-siem-reap",
    title: "Agree on tuk-tuk routes first",
    tip: "For temple circuits or city stops, confirm the route, waiting time, and price before leaving.",
    category: "transport",
    is_published: 1
  },
  {
    id: "tip-korea-transit-card",
    country_id: "country-kr",
    region_id: "region-kr-seoul",
    title: "Buy a transit card early",
    tip: "A rechargeable transit card makes subway, bus, and convenience-store payments easier in Seoul and Busan.",
    category: "transport",
    is_published: 1
  },
  {
    id: "tip-korea-restaurant-queue",
    country_id: "country-kr",
    region_id: "region-kr-seoul",
    title: "Expect queues at famous restaurants",
    tip: "Popular spots can use tablet or kiosk waitlists. Go off-peak when your schedule is tight.",
    category: "food",
    is_published: 1
  },
  {
    id: "tip-korea-navigation",
    country_id: "country-kr",
    region_id: "region-kr-seoul",
    title: "Use local map apps",
    tip: "Local map apps often have better transit and walking routes than global maps in South Korea.",
    category: "apps",
    is_published: 1
  },
  {
    id: "tip-japan-ic-card",
    country_id: "country-jp",
    region_id: "region-jp-tokyo",
    title: "Set up an IC card",
    tip: "IC cards make trains, buses, vending machines, and convenience stores much easier.",
    category: "transport",
    is_published: 1
  },
  {
    id: "tip-japan-luggage",
    country_id: "country-jp",
    region_id: "region-jp-kyoto",
    title: "Use luggage forwarding",
    tip: "Forward big bags between hotels when moving by train, especially on Kyoto and Tokyo legs.",
    category: "transport",
    is_published: 1
  },
  {
    id: "tip-japan-quiet-trains",
    country_id: "country-jp",
    region_id: "region-jp-tokyo",
    title: "Keep trains quiet",
    tip: "Set phones to silent and keep calls off the train. It is a small habit that makes travel smoother.",
    category: "etiquette",
    is_published: 1
  }
];

export const seedStore: TravelStore = {
  countries,
  regions,
  cities,
  places,
  recommendations,
  itinerary_templates,
  local_tips,
  scrape_jobs: [],
  scraped_sources: [],
  content_drafts: [],
  favorites: [],
  travel_plans: [],
  travel_plan_items: []
};
