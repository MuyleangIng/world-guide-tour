export const COUNTRY_NAME_ALIASES: Record<string, string> = {
  "Bosnia and Herz.": "Bosnia and Herzegovina",
  "Central African Rep.": "Central African Republic",
  Czechia: "Czech Republic",
  "Dem. Rep. Congo": "Democratic Republic of the Congo",
  "Dominican Rep.": "Dominican Republic",
  "Eq. Guinea": "Equatorial Guinea",
  "Korea": "South Korea",
  "N. Cyprus": "Cyprus",
  "Republic of Korea": "South Korea",
  "Russian Federation": "Russia",
  "S. Korea": "South Korea",
  "S. Sudan": "South Sudan",
  "Solomon Is.": "Solomon Islands",
  "United States of America": "United States",
  USA: "United States",
  "Viet Nam": "Vietnam",
  "W. Sahara": "Western Sahara"
};

export function resolveCountryName(name: string) {
  const trimmed = name.trim();
  return COUNTRY_NAME_ALIASES[trimmed] || trimmed;
}

export function normalizeCountryName(name: string) {
  return resolveCountryName(name)
    .trim()
    .toLowerCase()
    .replace(/\s+/g, " ");
}
