import { addMinutes } from "date-fns";
import { prisma } from "@/lib/prisma";
import { tryCatch } from "@/lib/try-catch";
import {
  addDaysToKey,
  dayOfWeekOf,
  safeTimeZone,
  toDateKey,
  zonedDateKey,
  zonedTime,
} from "@/lib/timezone";
import { AppointmentStatus } from "../../prisma/generated";

/** Slots start on a fixed grid (every 15 minutes, on the quarter hour). */
const SLOT_STEP_MINUTES = 15;

const ACTIVE_STATUSES = [AppointmentStatus.CONFIRMED, AppointmentStatus.RESCHEDULED];

type Interval = { start: Date; end: Date };

type GetAvailableSlotsArgs = {
  teamId: string;
  serviceId: string;
  employeeIds?: string[]; // Optional filter
  /** Calendar date in the team's timezone, "YYYY-MM-DD". */
  date?: string;
};

function overlaps(a: Interval, b: Interval) {
  return a.start < b.end && b.start < a.end;
}

/** Busy intervals of a member: appointments (plus their service buffer) and block-offs. */
function busyIntervals(member: {
  blockOffs: { start: Date; end: Date }[];
  appointments: { start: Date; end: Date; service: { buffer: number } | null }[];
}): Interval[] {
  return [
    ...member.blockOffs.map((b) => ({ start: new Date(b.start), end: new Date(b.end) })),
    ...member.appointments.map((a) => ({
      start: new Date(a.start),
      end: addMinutes(new Date(a.end), a.service?.buffer ?? 0),
    })),
  ];
}

/**
 * Bookable windows for one day: each availability window of the member,
 * clipped to the team's business hours. All wall-clock times are in the
 * team's timezone.
 */
function bookableWindows(
  dateKey: string,
  timeZone: string,
  availability: { dayOfWeek: number; startTime: string; endTime: string }[],
  businessHours: { dayOfWeek: number; openTime: string; closeTime: string }[]
): Interval[] {
  const dayOfWeek = dayOfWeekOf(dateKey);
  const business = businessHours.find((b) => b.dayOfWeek === dayOfWeek);
  if (!business) return [];
  const open = zonedTime(dateKey, business.openTime, timeZone);
  const close = zonedTime(dateKey, business.closeTime, timeZone);

  return availability
    .filter((a) => a.dayOfWeek === dayOfWeek)
    .map((a) => {
      const start = zonedTime(dateKey, a.startTime, timeZone);
      const end = zonedTime(dateKey, a.endTime, timeZone);
      return {
        start: new Date(Math.max(start.getTime(), open.getTime())),
        end: new Date(Math.min(end.getTime(), close.getTime())),
      };
    })
    .filter((w) => w.start < w.end);
}

/** First grid-aligned instant at or after `date` (grid is relative to the hour). */
function alignToGrid(date: Date) {
  const step = SLOT_STEP_MINUTES * 60_000;
  return new Date(Math.ceil(date.getTime() / step) * step);
}

/** Available start times (ISO strings, UTC) for a service on a given day. */
export async function getAvailableSlots({
  teamId,
  serviceId,
  employeeIds,
  date,
}: GetAvailableSlotsArgs) {
  if (!teamId || !serviceId || !employeeIds || employeeIds.length === 0 || !date)
    return [];

  const team = await prisma.team.findUnique({
    where: { id: teamId },
    select: { timezone: true, businessHours: true, settings: true },
  });
  if (!team) throw new Error("Team not found");
  const timeZone = safeTimeZone(team.timezone);

  const service = await prisma.service.findUnique({ where: { id: serviceId } });
  if (!service || service.teamId !== teamId) throw new Error("Service not found");
  const { duration, buffer } = service;

  const dateKey = toDateKey(date);
  // The whole day in the team's timezone, padded so long appointments/block-offs
  // that start the day before are still seen.
  const dayStart = zonedTime(dateKey, "00:00", timeZone);
  const dayEnd = zonedTime(addDaysToKey(dateKey, 1), "00:00", timeZone);
  const searchStart = addMinutes(dayStart, -24 * 60);

  const minNotice = team.settings?.minBookingNoticeMinutes ?? 5;
  const earliest = addMinutes(new Date(), minNotice);

  const employees = await prisma.teamMember.findMany({
    where: {
      teamId,
      isActive: true,
      isSchedulable: true,
      id: { in: employeeIds },
      services: { some: { id: serviceId } },
    },
    include: {
      availability: true,
      blockOffs: { where: { start: { lt: dayEnd }, end: { gt: searchStart } } },
      appointments: {
        where: {
          status: { in: ACTIVE_STATUSES },
          start: { lt: dayEnd },
          end: { gt: searchStart },
        },
        include: { service: true },
      },
    },
  });

  const slots = new Set<string>();

  for (const employee of employees) {
    const busy = busyIntervals(employee);
    for (const window of bookableWindows(dateKey, timeZone, employee.availability, team.businessHours)) {
      for (
        let cursor = alignToGrid(window.start);
        // the service itself must finish inside the window; the buffer may run past it
        addMinutes(cursor, duration) <= window.end;
        cursor = addMinutes(cursor, SLOT_STEP_MINUTES)
      ) {
        if (cursor < earliest) continue;
        const candidate = { start: cursor, end: addMinutes(cursor, duration + buffer) };
        if (!busy.some((b) => overlaps(candidate, b))) slots.add(cursor.toISOString());
      }
    }
  }

  return Array.from(slots).sort();
}

/**
 * Re-checks a single slot for a single member right before booking (the page
 * may have been open for a while). Mirrors getAvailableSlots exactly.
 */
export async function validateSlotAvailability({
  teamId,
  serviceId,
  employeeId,
  startTime,
}: {
  teamId: string;
  serviceId: string;
  employeeId: string;
  startTime: string;
}) {
  return tryCatch(
    (async () => {
      const start = new Date(startTime);
      if (Number.isNaN(start.getTime())) throw new Error("Invalid time slot");

      const team = await prisma.team.findUnique({
        where: { id: teamId },
        select: { timezone: true, businessHours: true, settings: true },
      });
      if (!team) throw new Error("Team not found");
      const timeZone = safeTimeZone(team.timezone);

      const service = await prisma.service.findUnique({ where: { id: serviceId } });
      if (!service || service.teamId !== teamId) throw new Error("Service not found");

      const appointmentEnd = addMinutes(start, service.duration);
      const candidate = { start, end: addMinutes(appointmentEnd, service.buffer) };
      const searchStart = addMinutes(start, -24 * 60);

      const employee = await prisma.teamMember.findFirst({
        where: {
          id: employeeId,
          teamId,
          isActive: true,
          isSchedulable: true,
          services: { some: { id: serviceId } },
        },
        include: {
          availability: true,
          blockOffs: { where: { start: { lt: candidate.end }, end: { gt: searchStart } } },
          appointments: {
            where: {
              status: { in: ACTIVE_STATUSES },
              start: { lt: candidate.end },
              end: { gt: searchStart },
            },
            include: { service: true },
          },
        },
      });
      if (!employee) throw new Error("Employee not found or not available");

      const dateKey = zonedDateKey(start, timeZone);
      const fitsWindow = bookableWindows(dateKey, timeZone, employee.availability, team.businessHours).some(
        (w) => start >= w.start && appointmentEnd <= w.end
      );
      if (!fitsWindow) throw new Error("Time slot outside of availability or business hours");

      if (busyIntervals(employee).some((b) => overlaps(candidate, b))) {
        throw new Error("Time slot conflicts with an existing appointment or block-off");
      }

      const minNotice = team.settings?.minBookingNoticeMinutes ?? 5;
      if (start < addMinutes(new Date(), minNotice)) {
        throw new Error("Booking too close to current time");
      }

      return { available: true };
    })()
  );
}
