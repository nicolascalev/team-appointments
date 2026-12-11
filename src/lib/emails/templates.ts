// One function per transactional email. Each returns { subject, html, text }.
// Templates take plain data (not Prisma objects) so they can be previewed
// with sample data at /api/email-preview in development.

import {
  badge,
  Block,
  button,
  codeBox,
  DetailRow,
  detailsTable,
  divider,
  heading,
  note,
  paragraph,
  quote,
  signOff,
  subheading,
} from "./components";
import { renderEmail, RenderedEmail } from "./layout";
import { appointmentIcsAttachment } from "./ics";
import {
  appUrl,
  firstName,
  formatDate,
  formatDateTime,
  formatDuration,
  formatPrice,
  formatShortDate,
  formatTime,
  formatTimeRange,
  googleCalendarUrl,
  oneLine,
} from "./utils";

export type { RenderedEmail } from "./layout";

// ---------------------------------------------------------------------------
// Appointment data
// ---------------------------------------------------------------------------

export type AppointmentEmailData = {
  id: string;
  serviceName: string;
  durationMinutes: number;
  price?: number | null;
  currencyCode?: string | null;
  staffName: string;
  clientName: string;
  clientEmail: string;
  clientPhone?: string | null;
  notes?: string | null;
  start: Date;
  end: Date;
  team: {
    name: string;
    slug: string;
    timezone?: string | null;
    location?: string | null;
    contactEmail?: string | null;
    contactPhone?: string | null;
    cancellationPolicy?: string | null;
  };
};

/** Minimal shape of an appointment loaded with service, team and member. */
type AppointmentLike = {
  id: string;
  clientName: string;
  clientEmail: string;
  clientPhone?: string | null;
  notes?: string | null;
  start: Date | string;
  end: Date | string;
  service: {
    name: string;
    duration: number;
    price?: number | null;
    currencyCode?: string | null;
  };
  teamMember: { user: { name: string | null } };
  team: {
    name: string;
    slug: string;
    timezone?: string | null;
    location?: string | null;
    contactEmail?: string | null;
    contactPhone?: string | null;
    settings?: { cancellationPolicy?: string | null } | null;
  };
};

/** Map an appointment (with relations) to template data. */
export function toAppointmentEmailData(
  appointment: AppointmentLike,
  extra?: { cancellationPolicy?: string | null }
): AppointmentEmailData {
  const { team, service } = appointment;
  return {
    id: appointment.id,
    serviceName: service.name,
    durationMinutes: service.duration,
    price: service.price,
    currencyCode: service.currencyCode,
    staffName: appointment.teamMember.user.name || "Your specialist",
    clientName: appointment.clientName,
    clientEmail: appointment.clientEmail,
    clientPhone: appointment.clientPhone,
    notes: appointment.notes,
    start: new Date(appointment.start),
    end: new Date(appointment.end),
    team: {
      name: team.name,
      slug: team.slug,
      timezone: team.timezone,
      location: team.location,
      contactEmail: team.contactEmail,
      contactPhone: team.contactPhone,
      cancellationPolicy:
        extra?.cancellationPolicy ?? team.settings?.cancellationPolicy ?? null,
    },
  };
}

function when(a: AppointmentEmailData) {
  const tz = a.team.timezone;
  return {
    date: formatDate(a.start, tz),
    shortDate: formatShortDate(a.start, tz),
    time: formatTime(a.start, tz),
    timeRange: formatTimeRange(a.start, a.end, tz),
  };
}

function appointmentRows(
  a: AppointmentEmailData,
  show: {
    client?: boolean;
    staff?: boolean;
    location?: boolean;
    price?: boolean;
  }
): Array<DetailRow | null> {
  const w = when(a);
  const price = show.price ? formatPrice(a.price, a.currencyCode) : null;
  return [
    show.client ? { label: "Client", value: a.clientName } : null,
    show.client
      ? {
          label: "Email",
          value: a.clientEmail,
          href: `mailto:${a.clientEmail}`,
        }
      : null,
    show.client && a.clientPhone
      ? { label: "Phone", value: a.clientPhone, href: telHref(a.clientPhone) }
      : null,
    { label: "Service", value: a.serviceName },
    show.staff ? { label: "With", value: a.staffName } : null,
    { label: "Date", value: w.date },
    { label: "Time", value: w.timeRange },
    { label: "Duration", value: formatDuration(a.durationMinutes) },
    show.location
      ? a.team.location
        ? { label: "Where", value: a.team.name, sub: a.team.location }
        : { label: "Where", value: a.team.name }
      : null,
    price ? { label: "Price", value: price } : null,
  ];
}

function teamContactNote(a: AppointmentEmailData, lead: string): Block | null {
  const { contactEmail, contactPhone, name } = a.team;
  if (!contactEmail && !contactPhone) return null;
  const parts: Parameters<typeof note> = [`${lead} Contact ${name} at `];
  if (contactEmail)
    parts.push({ a: contactEmail, href: `mailto:${contactEmail}` });
  if (contactEmail && contactPhone) parts.push(" or ");
  if (contactPhone) parts.push({ a: contactPhone, href: telHref(contactPhone) });
  parts.push(".");
  return note(...parts);
}

function telHref(phone: string) {
  return `tel:${phone.replace(/[^\d+]/g, "")}`;
}

function greeting(name: string | null | undefined) {
  const first = firstName(name);
  return first ? `Hi ${first}, ` : "Hi there, ";
}

function compact(blocks: Array<Block | null | false | undefined>): Block[] {
  return blocks.filter(Boolean) as Block[];
}

const staffReason = (team: string) =>
  `You're receiving this email because you're a team member at ${team} on Teamlypro and this appointment is assigned to you.`;
const adminReason = (team: string) =>
  `You're receiving this email because you're an admin of ${team} on Teamlypro.`;

// ---------------------------------------------------------------------------
// Bookings
// ---------------------------------------------------------------------------

/** To the client, right after they book. */
export function bookingConfirmationEmail(
  a: AppointmentEmailData
): RenderedEmail {
  const w = when(a);
  const first = firstName(a.clientName);
  const bookingUrl = appUrl(`/confirmation/${encodeURIComponent(a.id)}`);
  const rebookUrl = appUrl(`/${encodeURIComponent(a.team.slug)}/book`);
  const calendarUrl = googleCalendarUrl({
    title: `${a.serviceName} at ${a.team.name}`,
    start: a.start,
    end: a.end,
    details: `With ${a.staffName}. Manage your booking: ${bookingUrl}`,
    location: a.team.location || a.team.name,
  });

  const blocks = compact([
    badge("confirmed"),
    heading(first ? `You're booked, ${first}!` : "You're booked!"),
    paragraph(
      "Thanks for booking with ",
      { b: a.team.name },
      ". Here's everything you need for your visit."
    ),
    detailsTable(
      appointmentRows(a, { staff: true, location: true, price: true })
    ),
    a.notes ? quote(a.notes, "Your note") : null,
    button("View booking", bookingUrl),
    note(
      "Add it to your calendar: open the attached invite (works with Apple Calendar, Outlook and Google Calendar) or ",
      { a: "add it to Google Calendar", href: calendarUrl },
      "."
    ),
    divider(),
    subheading("Need to make a change?"),
    note(
      "You can cancel from your booking page. To pick a different time, cancel this booking and choose a new slot on ",
      { a: `${a.team.name}'s booking page`, href: rebookUrl },
      "."
    ),
    a.team.cancellationPolicy
      ? note({ b: "Cancellation policy: " }, a.team.cancellationPolicy)
      : null,
    teamContactNote(a, "Questions about your appointment?"),
    signOff(),
  ]);

  return {
    ...renderEmail(blocks, {
      subject: oneLine(
        `Booking confirmed: ${a.serviceName} at ${a.team.name} on ${w.shortDate}`
      ),
      title: "Your booking is confirmed",
      preheader: `${w.shortDate} at ${w.time} with ${a.staffName}. View or cancel your booking anytime.`,
      reason: `You're receiving this email because you booked an appointment with ${a.team.name} through Teamlypro.`,
    }),
    attachments: [appointmentIcsAttachment(a, { status: "booked", audience: "client" })],
  };
}

/** To the team member the appointment was assigned to. */
export function newAppointmentForStaffEmail(
  a: AppointmentEmailData,
  recipientName?: string | null
): RenderedEmail {
  const w = when(a);
  const blocks = compact([
    badge("new-booking"),
    heading("You have a new appointment"),
    paragraph(
      greeting(recipientName),
      { b: a.clientName },
      " just booked ",
      { b: a.serviceName },
      ` with you at ${a.team.name}.`
    ),
    detailsTable(appointmentRows(a, { client: true, price: true })),
    a.notes ? quote(a.notes, "Client note") : null,
    button("Open your calendar", appUrl("/dashboard")),
    note(
      `${firstName(a.clientName) || "The client"} got a confirmation email and can cancel from their booking page. If they do, we'll email you right away.`
    ),
    signOff(),
  ]);

  return {
    ...renderEmail(blocks, {
      subject: oneLine(
        `New booking: ${a.clientName}, ${a.serviceName} on ${w.shortDate} at ${w.time}`
      ),
      title: "New appointment",
      preheader: `${a.clientName} booked ${a.serviceName} with you on ${w.shortDate} at ${w.time}.`,
      reason: staffReason(a.team.name),
    }),
    attachments: [appointmentIcsAttachment(a, { status: "booked", audience: "staff" })],
  };
}

/** To every admin of the team. */
export function newBookingForAdminEmail(
  a: AppointmentEmailData,
  recipientName?: string | null
): RenderedEmail {
  const w = when(a);
  const blocks = compact([
    badge("new-booking"),
    heading(`New booking at ${a.team.name}`),
    paragraph(
      greeting(recipientName),
      { b: a.clientName },
      " booked ",
      { b: a.serviceName },
      " with ",
      { b: a.staffName },
      "."
    ),
    detailsTable(
      appointmentRows(a, { client: true, staff: true, price: true })
    ),
    a.notes ? quote(a.notes, "Client note") : null,
    button("Open admin dashboard", appUrl("/admin/dashboard")),
    note(`${a.staffName} has been notified as well.`),
    signOff(),
  ]);

  return renderEmail(blocks, {
    subject: oneLine(
      `New booking at ${a.team.name}: ${a.serviceName} with ${a.staffName}`
    ),
    title: "New booking",
    preheader: `${a.clientName} booked ${a.serviceName} with ${a.staffName} on ${w.shortDate} at ${w.time}.`,
    reason: adminReason(a.team.name),
  });
}

// ---------------------------------------------------------------------------
// Cancellations
// ---------------------------------------------------------------------------

/** To the client, after they cancel from their booking page. */
export function bookingCancelledForClientEmail(
  a: AppointmentEmailData
): RenderedEmail {
  const w = when(a);
  const blocks = compact([
    badge("cancelled"),
    heading("Your booking is cancelled"),
    paragraph(
      greeting(a.clientName),
      "your appointment with ",
      { b: a.team.name },
      " has been cancelled. There's nothing else you need to do."
    ),
    detailsTable(appointmentRows(a, { staff: true })),
    button(
      "Book a new time",
      appUrl(`/${encodeURIComponent(a.team.slug)}/book`)
    ),
    teamContactNote(a, "Didn't mean to cancel?"),
    signOff(),
  ]);

  return {
    ...renderEmail(blocks, {
      subject: oneLine(
        `Cancelled: ${a.serviceName} at ${a.team.name} on ${w.shortDate}`
      ),
      title: "Your booking is cancelled",
      preheader: `Your ${w.time} appointment with ${a.staffName} is cancelled. Book a new time whenever you're ready.`,
      reason: `You're receiving this email because a booking made with this email address at ${a.team.name} was cancelled.`,
    }),
    attachments: [appointmentIcsAttachment(a, { status: "cancelled", audience: "client" })],
  };
}

/** To the team member whose appointment was cancelled. */
export function appointmentCancelledForStaffEmail(
  a: AppointmentEmailData,
  recipientName?: string | null
): RenderedEmail {
  const w = when(a);
  const blocks = compact([
    badge("cancelled"),
    heading("An appointment was cancelled"),
    paragraph(
      greeting(recipientName),
      { b: a.clientName },
      " cancelled their ",
      { b: a.serviceName },
      " appointment with you. The time slot is open again for new bookings."
    ),
    detailsTable(appointmentRows(a, { client: true, price: true })),
    a.notes ? quote(a.notes, "Client note") : null,
    button("Open your calendar", appUrl("/dashboard")),
    signOff(),
  ]);

  return {
    ...renderEmail(blocks, {
      subject: oneLine(
        `Cancelled: ${a.clientName}, ${a.serviceName} on ${w.shortDate} at ${w.time}`
      ),
      title: "Appointment cancelled",
      preheader: `${a.clientName} cancelled. Your ${w.time} slot on ${w.shortDate} is open again.`,
      reason: staffReason(a.team.name),
    }),
    attachments: [appointmentIcsAttachment(a, { status: "cancelled", audience: "staff" })],
  };
}

/** To every admin of the team. */
export function appointmentCancelledForAdminEmail(
  a: AppointmentEmailData,
  recipientName?: string | null
): RenderedEmail {
  const w = when(a);
  const blocks = compact([
    badge("cancelled"),
    heading("A booking was cancelled"),
    paragraph(
      greeting(recipientName),
      { b: a.clientName },
      " cancelled their ",
      { b: a.serviceName },
      " appointment with ",
      { b: a.staffName },
      ` at ${a.team.name}. The slot is open again for new bookings.`
    ),
    detailsTable(
      appointmentRows(a, { client: true, staff: true, price: true })
    ),
    button("Open admin dashboard", appUrl("/admin/dashboard")),
    signOff(),
  ]);

  return renderEmail(blocks, {
    subject: oneLine(
      `Cancelled at ${a.team.name}: ${a.serviceName} with ${a.staffName} on ${w.shortDate}`
    ),
    title: "Booking cancelled",
    preheader: `${a.clientName} cancelled their ${w.time} appointment on ${w.shortDate}. The slot is open again.`,
    reason: adminReason(a.team.name),
  });
}

// ---------------------------------------------------------------------------
// Team
// ---------------------------------------------------------------------------

export type TeamInviteEmailData = {
  inviterName: string;
  teamName: string;
  inviteeEmail: string;
  inviteeName?: string | null;
  expiresInDays?: number;
};

/** To someone an admin invited to their team. */
export function teamInviteEmail(d: TeamInviteEmailData): RenderedEmail {
  const days = d.expiresInDays ?? 7;
  const blocks = compact([
    badge("invite"),
    heading(`Join ${d.teamName} on Teamlypro`),
    paragraph(
      greeting(d.inviteeName),
      { b: d.inviterName },
      " invited you to join ",
      { b: d.teamName },
      ". Once you accept, you can be added to services and clients can book appointments with you."
    ),
    button("Accept invite", appUrl("/team")),
    note(
      "Sign in as ",
      { b: d.inviteeEmail },
      " and you'll find the invite under Team invites on your Team page."
    ),
    note(
      "New to Teamlypro? ",
      { a: "Create a free account", href: appUrl("/register") },
      " with this email address and the invite will be waiting for you."
    ),
    note(
      `This invite expires in ${days} days. If you weren't expecting it, you can safely ignore this email.`
    ),
    signOff(),
  ]);

  return renderEmail(blocks, {
    subject: oneLine(
      `${d.inviterName} invited you to join ${d.teamName} on Teamlypro`
    ),
    title: `Join ${d.teamName} on Teamlypro`,
    preheader: `Accept your invite to start taking bookings with ${d.teamName}. It expires in ${days} days.`,
    reason: `You're receiving this email because ${d.inviterName} invited ${d.inviteeEmail} to join ${d.teamName} on Teamlypro.`,
  });
}

export type MemberSettingsEmailData = {
  memberName?: string | null;
  teamName: string;
  role?: "ADMIN" | "MEMBER" | string | null;
  isActive?: boolean | null;
  isSchedulable?: boolean | null;
  services?: string[] | null;
};

/** To a team member after an admin updates their settings. */
export function memberSettingsUpdatedEmail(
  d: MemberSettingsEmailData
): RenderedEmail {
  const rows: Array<DetailRow | null> = [
    { label: "Team", value: d.teamName },
    d.role
      ? { label: "Role", value: d.role === "ADMIN" ? "Admin" : "Member" }
      : null,
    typeof d.isActive === "boolean"
      ? { label: "Status", value: d.isActive ? "Active" : "Inactive" }
      : null,
    typeof d.isSchedulable === "boolean"
      ? {
          label: "Bookings",
          value: d.isSchedulable
            ? "Clients can book you"
            : "Not bookable right now",
        }
      : null,
    d.services
      ? {
          label: "Services",
          value: d.services.length ? d.services.join(", ") : "None assigned",
        }
      : null,
  ];

  const blocks = compact([
    badge("settings"),
    heading("Your team settings were updated"),
    paragraph(
      greeting(d.memberName),
      "an admin at ",
      { b: d.teamName },
      " updated your team member settings. Here's where things stand now:"
    ),
    detailsTable(rows),
    button("Review your settings", appUrl("/team")),
    note(
      "Your availability and time off may have changed too. If you're part of more than one team, make sure ",
      { b: d.teamName },
      " is selected."
    ),
    note(`Something look off? Reach out to an admin at ${d.teamName}.`),
    signOff(),
  ]);

  return renderEmail(blocks, {
    subject: oneLine(`Your settings at ${d.teamName} were updated`),
    title: "Your team settings were updated",
    preheader: `An admin updated your role, services or availability at ${d.teamName}. Take a quick look.`,
    reason: `You're receiving this email because you're a member of ${d.teamName} on Teamlypro.`,
  });
}

export type NewMemberEmailData = {
  adminName?: string | null;
  teamName: string;
  memberName?: string | null;
  memberEmail: string;
  role?: "ADMIN" | "MEMBER" | string | null;
  joinedAt: Date;
  timezone?: string | null;
};

/** To team admins when someone accepts an invite. */
export function newMemberJoinedEmail(d: NewMemberEmailData): RenderedEmail {
  const member = d.memberName || d.memberEmail;
  const blocks = compact([
    badge("new-member"),
    heading(`${member} joined your team`),
    paragraph(
      greeting(d.adminName),
      { b: member },
      " accepted the invite and is now part of ",
      { b: d.teamName },
      "."
    ),
    detailsTable([
      { label: "Name", value: d.memberName || "Not provided" },
      {
        label: "Email",
        value: d.memberEmail,
        href: `mailto:${d.memberEmail}`,
      },
      d.role
        ? { label: "Role", value: d.role === "ADMIN" ? "Admin" : "Member" }
        : null,
      { label: "Joined", value: formatDateTime(d.joinedAt, d.timezone) },
    ]),
    subheading("Next step"),
    note(
      "Assign their services and set their availability so clients can start booking them."
    ),
    button("Manage your team", appUrl("/admin")),
    signOff(),
  ]);

  return renderEmail(blocks, {
    subject: oneLine(`${member} joined ${d.teamName}`),
    title: "New team member",
    preheader: `${member} accepted your invite. Assign services and availability so clients can book them.`,
    reason: adminReason(d.teamName),
  });
}

// ---------------------------------------------------------------------------
// Account & security
// ---------------------------------------------------------------------------

export type PasswordResetCodeEmailData = {
  name?: string | null;
  email: string;
  code: string;
  expiresInHours?: number;
};

/** To a user who asked for a reset code on the sign-in page. */
export function passwordResetCodeEmail(
  d: PasswordResetCodeEmailData
): RenderedEmail {
  const hours = d.expiresInHours ?? 24;
  const blocks = compact([
    badge("key"),
    heading("Reset your password"),
    paragraph(
      greeting(d.name),
      "we got a request to reset the password for your Teamlypro account. Enter this code on the sign-in page, where you requested it, to choose a new password:"
    ),
    codeBox(d.code),
    note(
      `The code expires in ${hours} hours and works once. Don't share it with anyone. Teamlypro will never ask you for it.`
    ),
    note(
      "Didn't request this? You can safely ignore this email. Your password won't change unless someone enters this code."
    ),
    signOff(),
  ]);

  return renderEmail(blocks, {
    subject: "Your Teamlypro password reset code",
    title: "Reset your password",
    preheader: `Your code is ${d.code}. It expires in ${hours} hours.`,
    reason: `You're receiving this email because a password reset was requested for ${d.email} on Teamlypro.`,
  });
}

export type PasswordChangedEmailData = {
  name?: string | null;
  email: string;
  changedAt: Date;
};

function passwordChangedBlocks(
  d: PasswordChangedEmailData,
  how: string
): Block[] {
  return compact([
    badge("security"),
    heading(how === "reset" ? "Your password was reset" : "Your password was changed"),
    paragraph(
      greeting(d.name),
      "the password for your Teamlypro account was just ",
      how === "reset"
        ? "reset using a password reset code."
        : "changed from your profile settings."
    ),
    detailsTable([
      { label: "Account", value: d.email },
      { label: "When", value: formatDateTime(d.changedAt, "UTC") },
    ]),
    button("Sign in", appUrl("/login")),
    divider(),
    subheading("Wasn't you?"),
    note(
      "Secure your account right away: on the sign-in page, choose ",
      { b: "Forgot password?" },
      " to set a new password, then ",
      { a: "let us know", href: appUrl("/contact") },
      " so we can help."
    ),
    note("If you made this change, there's nothing else to do."),
    signOff(),
  ]);
}

/** After a password reset with a code (sign-in page flow). */
export function passwordResetSuccessEmail(
  d: PasswordChangedEmailData
): RenderedEmail {
  return renderEmail(passwordChangedBlocks(d, "reset"), {
    subject: "Your Teamlypro password was reset",
    title: "Your password was reset",
    preheader:
      "Your password was just reset. If this wasn't you, secure your account now.",
    reason: `You're receiving this email because the password for ${d.email} on Teamlypro was changed. We always send this for your security.`,
  });
}

/** After a password change from the profile page. */
export function passwordChangedEmail(
  d: PasswordChangedEmailData
): RenderedEmail {
  return renderEmail(passwordChangedBlocks(d, "profile"), {
    subject: "Your Teamlypro password was changed",
    title: "Your password was changed",
    preheader:
      "Your password was just changed from your profile. If this wasn't you, secure your account now.",
    reason: `You're receiving this email because the password for ${d.email} on Teamlypro was changed. We always send this for your security.`,
  });
}

// ---------------------------------------------------------------------------
// Contact form (internal)
// ---------------------------------------------------------------------------

export type ContactFormEmailData = {
  name: string;
  email: string;
  message: string;
  submittedAt: Date;
};

/** To the Teamlypro inbox when someone submits the contact form. */
export function contactFormSubmissionEmail(
  d: ContactFormEmailData
): RenderedEmail {
  const replyHref = `mailto:${d.email}?subject=${encodeURIComponent("Re: Your message to Teamlypro")}`;
  const preview = oneLine(d.message);
  const blocks = compact([
    badge("mail"),
    heading("New message from the contact form"),
    paragraph(
      { b: d.name },
      " sent a message through the contact form on teamlypro.com."
    ),
    detailsTable([
      { label: "Name", value: d.name },
      { label: "Email", value: d.email, href: `mailto:${d.email}` },
      { label: "Received", value: formatDateTime(d.submittedAt, "UTC") },
    ]),
    quote(d.message, "Message"),
    button(`Reply to ${firstName(d.name) || "sender"}`, replyHref),
    note(
      "You can also just hit reply: replies go straight to ",
      { b: d.email },
      "."
    ),
  ]);

  return renderEmail(blocks, {
    subject: oneLine(`New contact message from ${d.name}`),
    title: "New contact message",
    preheader: preview.length > 110 ? `${preview.slice(0, 107)}...` : preview,
    reason:
      "You're receiving this email because someone submitted the contact form on teamlypro.com.",
  });
}
