// Sample data for previewing every template at /api/email-preview (dev only).

import {
  AppointmentEmailData,
  appointmentCancelledForAdminEmail,
  appointmentCancelledForStaffEmail,
  bookingCancelledForClientEmail,
  bookingConfirmationEmail,
  contactFormSubmissionEmail,
  memberSettingsUpdatedEmail,
  newAppointmentForStaffEmail,
  newBookingForAdminEmail,
  newMemberJoinedEmail,
  passwordChangedEmail,
  passwordResetCodeEmail,
  passwordResetSuccessEmail,
  RenderedEmail,
  teamInviteEmail,
} from "./templates";

const sampleAppointment: AppointmentEmailData = {
  id: "8f6c2a1e-4b7d-4f0a-9c3e-2d1b5a7e9f10",
  serviceName: "Haircut & beard trim",
  durationMinutes: 45,
  price: 38,
  currencyCode: "USD",
  staffName: "Ana Morales",
  clientName: "Maria O'Connor",
  clientEmail: "maria.oconnor@example.com",
  clientPhone: "+1 (415) 555-0134",
  notes:
    "First visit! Please keep it a bit longer on top.\nRunning from work, might be 5 min late.",
  start: new Date("2026-12-18T15:30:00Z"),
  end: new Date("2026-12-18T16:15:00Z"),
  team: {
    name: "Fade & Co. Barbershop",
    slug: "fade-and-co",
    timezone: "America/New_York",
    location: "214 Bedford Ave, Brooklyn, NY 11249",
    contactEmail: "hello@fadeandco.com",
    contactPhone: "+1 (718) 555-0199",
    cancellationPolicy:
      "Please cancel at least 24 hours in advance so we can offer the slot to someone else.",
  },
};

export type EmailPreview = {
  description: string;
  recipient: string;
  render: () => RenderedEmail;
};

export const emailPreviews: Record<string, EmailPreview> = {
  bookingConfirmation: {
    description: "Client books an appointment",
    recipient: "Client",
    render: () => bookingConfirmationEmail(sampleAppointment),
  },
  newAppointmentForStaff: {
    description: "Client books an appointment",
    recipient: "Assigned team member",
    render: () => newAppointmentForStaffEmail(sampleAppointment, "Ana Morales"),
  },
  newBookingForAdmin: {
    description: "Client books an appointment",
    recipient: "Team admins",
    render: () => newBookingForAdminEmail(sampleAppointment, "Nicolas Guillen"),
  },
  bookingCancelledForClient: {
    description: "Client cancels from their booking page",
    recipient: "Client",
    render: () => bookingCancelledForClientEmail(sampleAppointment),
  },
  appointmentCancelledForStaff: {
    description: "Client cancels from their booking page",
    recipient: "Assigned team member",
    render: () =>
      appointmentCancelledForStaffEmail(sampleAppointment, "Ana Morales"),
  },
  appointmentCancelledForAdmin: {
    description: "Client cancels from their booking page",
    recipient: "Team admins",
    render: () =>
      appointmentCancelledForAdminEmail(sampleAppointment, "Nicolas Guillen"),
  },
  teamInvite: {
    description: "Admin invites people to the team",
    recipient: "Invitee",
    render: () =>
      teamInviteEmail({
        inviterName: "Nicolas Guillen",
        teamName: "Fade & Co. Barbershop",
        inviteeEmail: "jordan@example.com",
        inviteeName: null,
        expiresInDays: 7,
      }),
  },
  newMemberJoined: {
    description: "Invitee accepts the invite",
    recipient: "Team admins",
    render: () =>
      newMemberJoinedEmail({
        adminName: "Nicolas Guillen",
        teamName: "Fade & Co. Barbershop",
        memberName: "Jordan Lee",
        memberEmail: "jordan@example.com",
        role: "MEMBER",
        joinedAt: new Date("2026-12-10T14:05:00Z"),
        timezone: "America/New_York",
      }),
  },
  memberSettingsUpdated: {
    description: "Admin updates a member's settings",
    recipient: "Team member",
    render: () =>
      memberSettingsUpdatedEmail({
        memberName: "Ana Morales",
        teamName: "Fade & Co. Barbershop",
        role: "MEMBER",
        isActive: true,
        isSchedulable: true,
        services: ["Haircut & beard trim", "Kids cut", "Hot towel shave"],
      }),
  },
  passwordResetCode: {
    description: "User requests a reset code on the sign-in page",
    recipient: "User",
    render: () =>
      passwordResetCodeEmail({
        name: "Maria O'Connor",
        email: "maria.oconnor@example.com",
        code: "7KQ4ZD",
      }),
  },
  passwordResetSuccess: {
    description: "User resets their password with a code",
    recipient: "User",
    render: () =>
      passwordResetSuccessEmail({
        name: "Maria O'Connor",
        email: "maria.oconnor@example.com",
        changedAt: new Date("2026-12-10T15:42:00Z"),
      }),
  },
  passwordChanged: {
    description: "User changes their password from the profile page",
    recipient: "User",
    render: () =>
      passwordChangedEmail({
        name: "Maria O'Connor",
        email: "maria.oconnor@example.com",
        changedAt: new Date("2026-12-10T15:42:00Z"),
      }),
  },
  contactFormSubmission: {
    description: "Someone submits the contact form",
    recipient: "Teamlypro support inbox",
    render: () =>
      contactFormSubmissionEmail({
        name: "Sam <script>alert(1)</script> Rivera",
        email: "sam.rivera@example.com",
        message:
          "Hi! We run a small spa with 6 therapists. Can each therapist have their own working hours?\n\nAlso, is there a limit on how many services we can add?\n\nThanks,\nSam",
        submittedAt: new Date("2026-12-10T09:12:00Z"),
      }),
  },
};
