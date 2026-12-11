import { TZDate, tz } from "@date-fns/tz";
import { format } from "date-fns";

/**
 * Timezone rules for the whole app:
 *
 * - Every team has an IANA timezone (team.timezone, e.g. "America/New_York").
 * - Wall-clock values (business hours "09:00", availability, a booking date
 *   "2026-12-15", a block-off "2026-12-16 13:00:00") always mean that time
 *   in the TEAM's timezone, never the server's (UTC on Vercel) or the
 *   visitor's browser.
 * - Instants are stored as UTC Date objects in the database and are shown to
 *   people in the team's timezone.
 *
 * These helpers work the same on the server and in the browser.
 */

const FALLBACK_TIMEZONE = "UTC";

type Zone = string | null | undefined;

/** Returns a valid IANA timezone, falling back to UTC for empty/invalid values. */
export function safeTimeZone(timeZone?: string | null): string {
  if (!timeZone) return FALLBACK_TIMEZONE;
  try {
    new Intl.DateTimeFormat("en-US", { timeZone });
    return timeZone;
  } catch {
    return FALLBACK_TIMEZONE;
  }
}

function parseDateKey(dateKey: string) {
  const match = dateKey.trim().match(/^(\d{4})-(\d{2})-(\d{2})/);
  if (!match) throw new Error(`Invalid date: ${dateKey}`);
  return { year: Number(match[1]), month: Number(match[2]), day: Number(match[3]) };
}

/** Normalizes "2026-12-15", "2026-12-15T00:00:00.000Z" etc. to "2026-12-15". */
export function toDateKey(value: string): string {
  const { year, month, day } = parseDateKey(value);
  return `${year}-${String(month).padStart(2, "0")}-${String(day).padStart(2, "0")}`;
}

/** The instant at which the wall-clock `date` + `time` ("HH:mm") happens in `timeZone`. */
export function zonedTime(dateKey: string, time: string, timeZone: Zone): Date {
  const { year, month, day } = parseDateKey(dateKey);
  const [hours, minutes] = time.split(":").map(Number);
  return new Date(
    new TZDate(year, month - 1, day, hours, minutes || 0, 0, 0, safeTimeZone(timeZone)).getTime()
  );
}

/** Calendar date ("YYYY-MM-DD") of an instant, as seen in `timeZone`. */
export function zonedDateKey(date: Date | string | number, timeZone: Zone): string {
  return format(new Date(date), "yyyy-MM-dd", { in: tz(safeTimeZone(timeZone)) });
}

/** Day of week (0 = Sunday) of a calendar date, independent of any timezone. */
export function dayOfWeekOf(dateKey: string): number {
  const { year, month, day } = parseDateKey(dateKey);
  return new Date(Date.UTC(year, month - 1, day)).getUTCDay();
}

/** Adds whole days to a calendar date key. */
export function addDaysToKey(dateKey: string, days: number): string {
  const { year, month, day } = parseDateKey(dateKey);
  const d = new Date(Date.UTC(year, month - 1, day + days));
  return d.toISOString().slice(0, 10);
}

/** Minutes since midnight of an instant, as seen in `timeZone`. */
export function zonedMinutesOfDay(date: Date | string | number, timeZone: Zone): number {
  const d = new TZDate(new Date(date).getTime(), safeTimeZone(timeZone));
  return d.getHours() * 60 + d.getMinutes();
}

/**
 * Parses a date-time string from a form. Strings with an explicit offset
 * ("...Z", "+02:00") are absolute; strings without one
 * ("2026-12-16 13:00:00", Mantine's DateTimePicker format) are wall-clock
 * times in `timeZone`.
 */
export function parseInTimeZone(value: string | Date, timeZone: Zone): Date {
  if (value instanceof Date) return value;
  const trimmed = value.trim();
  if (/(z|[+-]\d{2}:?\d{2})$/i.test(trimmed)) return new Date(trimmed);
  const match = trimmed.match(/^(\d{4}-\d{2}-\d{2})(?:[ T](\d{2}):(\d{2}))?/);
  if (!match) return new Date(trimmed);
  return zonedTime(match[1], match[2] ? `${match[2]}:${match[3]}` : "00:00", timeZone);
}

/** Inverse of parseInTimeZone: an instant as a "YYYY-MM-DD HH:mm:ss" wall-clock string in `timeZone`. */
export function toZonedWallString(date: Date | string | number, timeZone: Zone): string {
  return format(new Date(date), "yyyy-MM-dd HH:mm:ss", { in: tz(safeTimeZone(timeZone)) });
}

/** date-fns `format`, evaluated in `timeZone`. */
export function formatInTimeZone(
  date: Date | string | number,
  timeZone: Zone,
  pattern: string
): string {
  return format(new Date(date), pattern, { in: tz(safeTimeZone(timeZone)) });
}

/** Short zone name for display, e.g. "EST", "GMT+1". */
export function timeZoneAbbreviation(date: Date | string | number, timeZone: Zone): string {
  const parts = new Intl.DateTimeFormat("en-US", {
    timeZone: safeTimeZone(timeZone),
    timeZoneName: "short",
  }).formatToParts(new Date(date));
  return parts.find((p) => p.type === "timeZoneName")?.value ?? safeTimeZone(timeZone);
}

/** Human label for a timezone, e.g. "New York (EST)". */
export function timeZoneLabel(timeZone: Zone, at: Date = new Date()): string {
  const zone = safeTimeZone(timeZone);
  const city = zone.split("/").pop()?.replace(/_/g, " ") ?? zone;
  return `${city} (${timeZoneAbbreviation(at, zone)})`;
}

/** Earliest calendar date ("YYYY-MM-DD") a client can book, in the team's timezone. */
export function minBookableDateKey(minNoticeMinutes: number, timeZone: Zone): string {
  return zonedDateKey(Date.now() + minNoticeMinutes * 60 * 1000, timeZone);
}
