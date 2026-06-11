export function getRegionLabel(countryName: string) {
  const labels: Record<string, string> = {
    Cambodia: "Province",
    France: "Region",
    Japan: "Prefecture",
    "South Korea": "Region",
    "United States": "State"
  };

  return labels[countryName] || "Region";
}

export function getRegionPluralLabel(countryName: string) {
  const singular = getRegionLabel(countryName);
  if (singular === "Province") {
    return "Provinces";
  }
  if (singular === "Prefecture") {
    return "Prefectures";
  }
  if (singular === "State") {
    return "States";
  }
  return "Regions";
}
