export const EDITORIAL_EASE = [0.22, 1, 0.36, 1] as const;

export const WEIGHTED_SPRING = {
  type: "spring" as const,
  stiffness: 85,
  damping: 22,
};

export const BASE_PATH = process.env.NEXT_PUBLIC_BASE_PATH ?? "";

export function assetPath(path: string): string {
  if (!path.startsWith("/")) return path;
  return `${BASE_PATH}${path}`;
}

export function buildGoogleCalendarUrl(params: {
  text: string;
  dates: string;
  location: string;
  details: string;
}): string {
  const url = new URL("https://calendar.google.com/calendar/render");
  url.searchParams.set("action", "TEMPLATE");
  url.searchParams.set("text", params.text);
  url.searchParams.set("dates", params.dates);
  url.searchParams.set("location", params.location);
  url.searchParams.set("details", params.details);
  return url.toString();
}
