// iCalendar (.ics, RFC 5545) attachments for appointment emails.
//
// Times are written in UTC ("...Z"), which every calendar app converts to the
// viewer's own timezone, so no VTIMEZONE block is needed.
//
// Both files use METHOD:PUBLISH. The UID is stable per appointment, so the
// cancellation file (STATUS:CANCELLED, higher SEQUENCE) updates the event the
// booking file added. METHOD:CANCEL is not used: RFC 5546 requires
// ORGANIZER/ATTENDEE scheduling for it, and Gmail/Outlook ignore a CANCEL
// that isn't part of a real invitation.
import type { AppointmentEmailData } from "./templates";
import type { EmailAttachment } from "./layout";
import { appUrl } from "./utils";

const ORGANIZER_EMAIL = "notifications@teamlypro.com";

type IcsOptions = {
  /** "booked" adds the event; "cancelled" marks that same event cancelled. */
  status: "booked" | "cancelled";
  /** Whose calendar this is for: changes the title and description. */
  audience: "client" | "staff";
};

function utcStamp(date: Date) {
  return date.toISOString().replace(/[-:]/g, "").replace(/\.\d{3}/, "");
}

/** Escape TEXT values (RFC 5545 §3.3.11). */
function escapeText(value: string) {
  return value
    .replace(/\\/g, "\\\\")
    .replace(/\r?\n/g, "\\n")
    .replace(/,/g, "\\,")
    .replace(/;/g, "\\;");
}

/** Fold lines longer than 75 octets (RFC 5545 §3.1). */
function fold(line: string) {
  const bytes = Buffer.from(line, "utf8");
  if (bytes.length <= 75) return line;
  const parts: string[] = [];
  let current = "";
  let currentBytes = 0;
  for (const char of line) {
    const size = Buffer.byteLength(char, "utf8");
    const limit = parts.length === 0 ? 75 : 74; // continuation lines start with a space
    if (currentBytes + size > limit) {
      parts.push(current);
      current = "";
      currentBytes = 0;
    }
    current += char;
    currentBytes += size;
  }
  parts.push(current);
  return parts.join("\r\n ");
}

export function buildAppointmentIcs(a: AppointmentEmailData, { status, audience }: IcsOptions): string {
  const cancelled = status === "cancelled";
  const bookingUrl = appUrl(`/confirmation/${encodeURIComponent(a.id)}`);
  const summary =
    audience === "client"
      ? `${a.serviceName} at ${a.team.name}`
      : `${a.serviceName} with ${a.clientName}`;
  const description =
    audience === "client"
      ? [`With ${a.staffName} at ${a.team.name}.`, `Manage or cancel your booking: ${bookingUrl}`]
      : [
          `Client: ${a.clientName} (${a.clientEmail}${a.clientPhone ? `, ${a.clientPhone}` : ""})`,
          a.notes ? `Note: ${a.notes}` : "",
          `Booked through Teamlypro: ${bookingUrl}`,
        ];

  const lines = [
    "BEGIN:VCALENDAR",
    "VERSION:2.0",
    "PRODID:-//Teamlypro//Appointments//EN",
    "CALSCALE:GREGORIAN",
    "METHOD:PUBLISH",
    "BEGIN:VEVENT",
    `UID:${a.id}@teamlypro.com`,
    `SEQUENCE:${cancelled ? 1 : 0}`,
    `DTSTAMP:${utcStamp(new Date())}`,
    `DTSTART:${utcStamp(a.start)}`,
    `DTEND:${utcStamp(a.end)}`,
    // Quoted parameter values can't contain DQUOTE (RFC 5545 §3.2).
    `ORGANIZER;CN="${a.team.name.replace(/"/g, "'")}":mailto:${ORGANIZER_EMAIL}`,
    `SUMMARY:${escapeText(cancelled ? `Cancelled: ${summary}` : summary)}`,
    `DESCRIPTION:${escapeText(description.filter(Boolean).join("\n"))}`,
    `LOCATION:${escapeText(a.team.location || a.team.name)}`,
    `URL:${bookingUrl}`,
    `STATUS:${cancelled ? "CANCELLED" : "CONFIRMED"}`,
    "TRANSP:OPAQUE",
  ];
  if (!cancelled && audience === "client") {
    lines.push(
      "BEGIN:VALARM",
      "ACTION:DISPLAY",
      `DESCRIPTION:${escapeText(`${summary} in 1 hour`)}`,
      "TRIGGER:-PT1H",
      "END:VALARM"
    );
  }
  lines.push("END:VEVENT", "END:VCALENDAR");

  return lines.map(fold).join("\r\n") + "\r\n";
}

/** The .ics as an email attachment (base64, as Brevo expects). */
export function appointmentIcsAttachment(a: AppointmentEmailData, options: IcsOptions): EmailAttachment {
  return {
    name: options.status === "cancelled" ? "cancelled-appointment.ics" : "appointment.ics",
    content: Buffer.from(buildAppointmentIcs(a, options), "utf8").toString("base64"),
  };
}
