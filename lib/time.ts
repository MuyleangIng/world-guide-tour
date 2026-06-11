export function formatLocalTime(timezone?: string | null) {
  if (!timezone) {
    return "Timezone not set";
  }

  try {
    return new Intl.DateTimeFormat("en", {
      timeZone: timezone,
      hour: "2-digit",
      minute: "2-digit",
      weekday: "short",
      month: "short",
      day: "numeric"
    }).format(new Date());
  } catch {
    return "Invalid timezone";
  }
}

export function mapLink(
  latitude?: number | null,
  longitude?: number | null,
  label?: string | null
) {
  if (typeof latitude === "number" && typeof longitude === "number") {
    return `https://www.google.com/maps/search/?api=1&query=${latitude},${longitude}`;
  }

  return `https://www.google.com/maps/search/?api=1&query=${encodeURIComponent(
    label ?? "travel place"
  )}`;
}
