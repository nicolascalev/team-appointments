// Shared helpers for transactional emails: escaping, URLs and formatting.

export const SITE_URL = "https://teamlypro.com";

const HTML_ESCAPES: Record<string, string> = {
  "&": "&amp;",
  "<": "&lt;",
  ">": "&gt;",
  '"': "&quot;",
  "'": "&#39;",
};

/** Escape a value for safe use in HTML text and attribute values. */
export function escapeHtml(value: unknown): string {
  return String(value ?? "").replace(/[&<>"']/g, (c) => HTML_ESCAPES[c]);
}

/** Collapse whitespace/newlines so user values are safe in a subject line. */
export function oneLine(value: unknown): string {
  return String(value ?? "")
    .replace(/\s+/g, " ")
    .trim();
}

/**
 * Absolute base URL of the app, without a trailing slash.
 * Handles NEXT_PUBLIC_URL values such as "https://$NEXT_PUBLIC_VERCEL_URL"
 * (expands the variable), bare hosts ("teamlypro.com") and trailing slashes.
 * Falls back to https://teamlypro.com.
 */
export function getBaseUrl(): string {
  let url = (process.env.NEXT_PUBLIC_URL ?? "").trim();

  // Expand "$VAR" / "${VAR}" references that were not expanded by the host.
  url = url.replace(
    /\$\{?([A-Z0-9_]+)\}?/gi,
    (_, name: string) => process.env[name] ?? ""
  );

  if (!/^https?:\/\//i.test(url)) {
    url = url ? `https://${url.replace(/^\/+/, "")}` : "";
  }

  try {
    const parsed = new URL(url);
    if (!parsed.hostname) return SITE_URL;
    return `${parsed.origin}${parsed.pathname}`.replace(/\/+$/, "");
  } catch {
    return SITE_URL;
  }
}

/** Build an absolute app URL from a path like "/confirmation/123". */
export function appUrl(path = "/"): string {
  return `${getBaseUrl()}${path.startsWith("/") ? path : `/${path}`}`;
}

/** Absolute URL of an image in /public/email. */
export function assetUrl(file: string): string {
  return appUrl(`/email/${file}`);
}

export function firstName(name: string | null | undefined): string {
  return oneLine(name).split(" ")[0] ?? "";
}

function safeTimeZone(timeZone: string | null | undefined): string {
  if (!timeZone) return "UTC";
  try {
    new Intl.DateTimeFormat("en-US", { timeZone }).format(new Date());
    return timeZone;
  } catch {
    return "UTC";
  }
}

/** e.g. "Thursday, December 18, 2026" */
export function formatDate(date: Date, timeZone?: string | null): string {
  return new Intl.DateTimeFormat("en-US", {
    weekday: "long",
    month: "long",
    day: "numeric",
    year: "numeric",
    timeZone: safeTimeZone(timeZone),
  }).format(date);
}

/** e.g. "Thu, Dec 18" */
export function formatShortDate(date: Date, timeZone?: string | null): string {
  return new Intl.DateTimeFormat("en-US", {
    weekday: "short",
    month: "short",
    day: "numeric",
    timeZone: safeTimeZone(timeZone),
  }).format(date);
}

/** e.g. "10:30 AM" */
export function formatTime(date: Date, timeZone?: string | null): string {
  return new Intl.DateTimeFormat("en-US", {
    hour: "numeric",
    minute: "2-digit",
    timeZone: safeTimeZone(timeZone),
  }).format(date);
}

/** Short zone label for a date, e.g. "EST", "GMT+1". */
export function formatTimeZoneName(
  date: Date,
  timeZone?: string | null
): string {
  const zone = safeTimeZone(timeZone);
  const part = new Intl.DateTimeFormat("en-US", {
    timeZone: zone,
    timeZoneName: "short",
  })
    .formatToParts(date)
    .find((p) => p.type === "timeZoneName");
  return part?.value ?? zone;
}

/** e.g. "10:30 AM – 11:15 AM EST" */
export function formatTimeRange(
  start: Date,
  end: Date,
  timeZone?: string | null
): string {
  return `${formatTime(start, timeZone)} – ${formatTime(end, timeZone)} ${formatTimeZoneName(start, timeZone)}`;
}

/** e.g. "Dec 10, 2026, 3:42 PM UTC" */
export function formatDateTime(date: Date, timeZone?: string | null): string {
  const zone = safeTimeZone(timeZone);
  return `${new Intl.DateTimeFormat("en-US", {
    month: "short",
    day: "numeric",
    year: "numeric",
    hour: "numeric",
    minute: "2-digit",
    timeZone: zone,
  }).format(date)} ${formatTimeZoneName(date, zone)}`;
}

/** e.g. "45 min", "1 hr", "1 hr 30 min" */
export function formatDuration(minutes: number): string {
  const h = Math.floor(minutes / 60);
  const m = minutes % 60;
  if (h === 0) return `${m} min`;
  return m === 0 ? `${h} hr` : `${h} hr ${m} min`;
}

/** Returns null when there is no price to show (null/0). */
export function formatPrice(
  price: number | null | undefined,
  currencyCode: string | null | undefined
): string | null {
  if (!price) return null;
  const currency = (currencyCode || "USD").toUpperCase();
  try {
    return new Intl.NumberFormat("en-US", {
      style: "currency",
      currency,
    }).format(price);
  } catch {
    return `${price} ${currency}`;
  }
}

/** Google Calendar "add event" link (an external page, no account needed). */
export function googleCalendarUrl(event: {
  title: string;
  start: Date;
  end: Date;
  details?: string;
  location?: string;
}): string {
  const stamp = (d: Date) =>
    d.toISOString().replace(/[-:]/g, "").replace(/\.\d{3}/, "");
  const params = new URLSearchParams({
    action: "TEMPLATE",
    text: event.title,
    dates: `${stamp(event.start)}/${stamp(event.end)}`,
  });
  if (event.details) params.set("details", event.details);
  if (event.location) params.set("location", event.location);
  return `https://calendar.google.com/calendar/render?${params.toString()}`;
}
