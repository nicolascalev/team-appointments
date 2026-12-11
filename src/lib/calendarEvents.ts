import { AppointmentFull, EventFull } from "./types";
import { zonedDateKey } from "./timezone";

/**
 * Calendar grouping helpers. A calendar cell is a plain date ("2026-12-15");
 * an event belongs to that cell when it happens on that date in its TEAM's
 * timezone, not in the viewer's browser timezone.
 */

export function appointmentDayKey(appointment: AppointmentFull): string {
  return zonedDateKey(appointment.start, appointment.team?.timezone);
}

export function appointmentsOnDay(
  appointments: AppointmentFull[] | undefined,
  dayKey: string
): AppointmentFull[] {
  return (appointments ?? []).filter((a) => appointmentDayKey(a) === dayKey);
}

export function blockOffCoversDay(blockOff: EventFull, dayKey: string): boolean {
  const timeZone = blockOff.teamMember?.team?.timezone;
  const start = new Date(blockOff.start).getTime();
  // An end exactly at midnight belongs to the previous day.
  const end = Math.max(start, new Date(blockOff.end).getTime() - 1);
  return (
    zonedDateKey(start, timeZone) <= dayKey && dayKey <= zonedDateKey(end, timeZone)
  );
}

export function blockOffsOnDay(
  blockOffs: EventFull[] | undefined,
  dayKey: string
): EventFull[] {
  return (blockOffs ?? []).filter((b) => blockOffCoversDay(b, dayKey));
}
