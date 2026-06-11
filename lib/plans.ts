import type { TravelPlan, TravelPlanItem } from "@/lib/types";

function pad(value: number) {
  return String(value).padStart(2, "0");
}

export function makeShareSlug(title: string) {
  const base = title
    .toLowerCase()
    .replace(/[^a-z0-9]+/g, "-")
    .replace(/(^-|-$)/g, "")
    .slice(0, 40);
  return `${base || "plan"}-${crypto.randomUUID().slice(0, 8)}`;
}

export function addDays(date: Date, days: number) {
  const copy = new Date(date);
  copy.setDate(copy.getDate() + days);
  return copy;
}

export function eventDateTime(startDate: string | null | undefined, day = 1, time = "09:00") {
  const base = startDate ? new Date(`${startDate}T00:00:00`) : new Date();
  const date = addDays(base, Math.max(0, day - 1));
  const [hours, minutes] = time.split(":").map(Number);
  date.setHours(hours || 9, minutes || 0, 0, 0);
  return date;
}

export function toIcsDate(date: Date) {
  return `${date.getUTCFullYear()}${pad(date.getUTCMonth() + 1)}${pad(
    date.getUTCDate()
  )}T${pad(date.getUTCHours())}${pad(date.getUTCMinutes())}${pad(
    date.getUTCSeconds()
  )}Z`;
}

function escapeIcs(value: string) {
  return value
    .replace(/\\/g, "\\\\")
    .replace(/,/g, "\\,")
    .replace(/;/g, "\\;")
    .replace(/\n/g, "\\n");
}

export function buildIcs(plan: TravelPlan, items: TravelPlanItem[]) {
  const events = items.map((item) => {
    const start = eventDateTime(plan.start_date, item.day_number, item.start_time || "09:00");
    const end = item.end_time
      ? eventDateTime(plan.start_date, item.day_number, item.end_time)
      : new Date(start.getTime() + 90 * 60 * 1000);

    return [
      "BEGIN:VEVENT",
      `UID:${item.id}@worldtrip-guide`,
      `DTSTAMP:${toIcsDate(new Date())}`,
      `DTSTART:${toIcsDate(start)}`,
      `DTEND:${toIcsDate(end)}`,
      `SUMMARY:${escapeIcs(item.title)}`,
      `DESCRIPTION:${escapeIcs(item.description || plan.title)}`,
      `LOCATION:${escapeIcs(item.address || "")}`,
      "END:VEVENT"
    ].join("\r\n");
  });

  return [
    "BEGIN:VCALENDAR",
    "VERSION:2.0",
    "PRODID:-//WorldTrip Guide//Travel Plan//EN",
    `X-WR-CALNAME:${escapeIcs(plan.title)}`,
    ...events,
    "END:VCALENDAR"
  ].join("\r\n");
}

export function googleCalendarUrl(plan: TravelPlan, item: TravelPlanItem) {
  const start = eventDateTime(plan.start_date, item.day_number, item.start_time || "09:00");
  const end = item.end_time
    ? eventDateTime(plan.start_date, item.day_number, item.end_time)
    : new Date(start.getTime() + 90 * 60 * 1000);
  const params = new URLSearchParams({
    action: "TEMPLATE",
    text: item.title,
    dates: `${toIcsDate(start).replace(/Z$/, "Z")}/${toIcsDate(end).replace(/Z$/, "Z")}`,
    details: item.description || plan.title,
    location: item.address || ""
  });
  return `https://calendar.google.com/calendar/render?${params.toString()}`;
}
