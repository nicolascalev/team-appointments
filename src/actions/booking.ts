"use server";
import { prisma } from "@/lib/prisma";
import { tryCatch } from "@/lib/try-catch";
import { validateSlotAvailability } from "./slots";
import { sendTemplateEmail } from "@/lib/sendEmail";
import {
  bookingConfirmationEmail,
  newAppointmentForStaffEmail,
  newBookingForAdminEmail,
  toAppointmentEmailData,
} from "@/lib/emails/templates";
import { AppointmentFull } from "@/lib/types";
import { AppointmentStatus, TeamRole } from "../../prisma/generated";

export async function getBookingPageData(slug: string) {
  // we select the team and include the services that are active and have a member that is schedulable, active, and has a service assigned
  const { data: team, error: teamError } = await tryCatch(
    prisma.team.findUnique({
      where: {
        slug,
      },
      include: {
        members: {
          where: {
            isActive: true,
          },
          include: {
            user: true,
          },
        },
        businessHours: true,
        services: {
          where: {
            isActive: true,
            teamMembers: {
              some: {
                isSchedulable: true,
                isActive: true,
              },
            },
          },
        },
      },
    })
  );

  if (teamError) {
    return { data: null, error: "Failed to load team" };
  }

  // No team: data and error are both null, and the page renders its 404.
  if (!team) {
    return { data: null, error: null };
  }

  return { data: team, error: null };
}

export async function getServiceBookingPageData(serviceId: string) {
  const { data: service, error: serviceError } = await tryCatch(
    prisma.service.findUnique({
      where: {
        id: serviceId,
      },
      include: {
        team: {
          include: {
            settings: true,
            businessHours: true,
            members: {
              where: {
                isActive: true,
                isSchedulable: true,
                services: {
                  some: {
                    id: serviceId,
                  },
                },
              },
              include: {
                user: true,
                availability: true,
              },
            },
          },
        },
      },
    })
  );

  if (serviceError) {
    return { data: null, error: "Failed to load service" };
  }

  // No service: data and error are both null, and the page renders its 404.
  if (!service) {
    return { data: null, error: null };
  }

  return { data: service, error: null };
}

export async function createBooking(data: {
  name: string;
  email: string;
  serviceId: string;
  employeeIds: string[];
  timeSlot: string;
}) {
  // Get the service to get the teamId
  const { data: service, error: serviceError } = await tryCatch(
    prisma.service.findUnique({
      where: { id: data.serviceId },
      select: { teamId: true, duration: true, buffer: true },
    })
  );

  if (serviceError || !service) {
    return { data: null, error: "Service not found" };
  }

  // Validate availability for each employee and find available ones
  const availableEmployees = [];

  for (const employeeId of data.employeeIds) {
    const { data: validationResult, error: validationError } =
      await validateSlotAvailability({
        teamId: service.teamId,
        serviceId: data.serviceId,
        employeeId,
        startTime: data.timeSlot,
      });

    if (!validationError && validationResult?.available) {
      availableEmployees.push(employeeId);
    }
  }

  if (availableEmployees.length === 0) {
    return {
      data: null,
      error: "No team members are available for this time slot",
    };
  }

  // Randomly select one available employee
  const selectedEmployeeId =
    availableEmployees[Math.floor(Math.random() * availableEmployees.length)];

  // Create the appointment with the selected employee. timeSlot is an ISO
  // instant produced by getAvailableSlots (team-timezone aware).
  const startTime = new Date(data.timeSlot);
  const endTime = new Date(startTime.getTime() + service.duration * 60 * 1000);

  const { data: appointment, error } = await tryCatch(
    prisma.appointment.create({
      data: {
        teamId: service.teamId,
        clientName: data.name,
        clientEmail: data.email,
        serviceId: data.serviceId,
        teamMemberId: selectedEmployeeId,
        start: startTime,
        end: endTime,
      },
      include: {
        service: true,
        teamMember: {
          include: {
            user: true,
          },
        },
        user: true,
        team: true,
      },
    })
  );

  if (error) {
    return { data: null, error: "Failed to create booking" };
  }

  // Two people can pass validation for the same slot at the same moment.
  // After inserting, look for an overlapping active appointment for the same
  // member; if there is one, the appointment with the larger id gives way,
  // so exactly one of two simultaneous bookings survives.
  const bufferEnd = new Date(endTime.getTime() + (service.buffer ?? 0) * 60 * 1000);
  const { data: clashes } = await tryCatch(
    prisma.appointment.findMany({
      where: {
        id: { not: appointment.id },
        teamMemberId: appointment.teamMemberId,
        status: { in: [AppointmentStatus.CONFIRMED, AppointmentStatus.RESCHEDULED] },
        start: { lt: bufferEnd },
        end: { gt: new Date(startTime.getTime() - 24 * 60 * 60 * 1000) },
      },
      include: { service: true },
    })
  );
  const clash = (clashes ?? []).find((other) => {
    const otherEnd = new Date(other.end.getTime() + (other.service?.buffer ?? 0) * 60 * 1000);
    return other.start < bufferEnd && startTime < otherEnd;
  });
  if (clash && clash.id < appointment.id) {
    await tryCatch(prisma.appointment.delete({ where: { id: appointment.id } }));
    return {
      data: null,
      error: "Sorry, that time was just booked by someone else. Please pick another slot.",
    };
  }

  // notify client
  try {
    await notifyClientBooking(appointment as AppointmentFull);
  } catch (error) {
    console.error("Error sending notification to client", error);
  }

  // notify team member and admins
  try {
    await notifyTeamAdminsAndMember(appointment as AppointmentFull);
  } catch (error) {
    console.error("Error sending notifications to team", error);
  }

  return { data: appointment, error: null };
}

async function notifyClientBooking(booking: AppointmentFull) {
  // The booking is loaded without team settings; fetch the cancellation policy
  const { data: settings } = await tryCatch(
    prisma.teamSettings.findUnique({
      where: { teamId: booking.teamId },
      select: { cancellationPolicy: true },
    })
  );

  await sendTemplateEmail(
    {
      email: booking.clientEmail,
      name: booking.clientName,
    },
    bookingConfirmationEmail(
      toAppointmentEmailData(booking, {
        cancellationPolicy: settings?.cancellationPolicy,
      })
    ),
    {
      senderName: booking.team.name
        ? `${booking.team.name} via Teamlypro`
        : "Teamlypro",
      senderEmail: "notifications@teamlypro.com",
    }
  );
}

async function notifyTeamAdminsAndMember(booking: AppointmentFull) {
  // Get team admins
  const { data: teamAdmins, error: adminsError } = await tryCatch(
    prisma.teamMember.findMany({
      where: {
        teamId: booking.teamId,
        role: TeamRole.ADMIN,
        isActive: true,
      },
      include: {
        user: true,
      },
    })
  );

  if (adminsError) {
    console.error("Error fetching team admins:", adminsError);
    return;
  }

  // Notify team admins (an admin who is also the assigned member only gets
  // the team-member email below, not both)
  const adminsToNotify = (teamAdmins ?? []).filter(
    (admin) => admin.id !== booking.teamMemberId
  );
  if (adminsToNotify.length > 0) {
    const adminNotificationPromises = adminsToNotify.map(admin =>
      notifyTeamAdmin(booking, admin.user)
    );
    await Promise.allSettled(adminNotificationPromises);
  }

  // Notify assigned team member
  if (booking.teamMember?.user) {
    await notifyTeamMember(booking, booking.teamMember.user);
  }
}

async function notifyTeamAdmin(booking: AppointmentFull, admin: { email: string; name: string | null }) {
  await sendTemplateEmail(
    {
      email: admin.email,
      name: admin.name || "Admin",
    },
    newBookingForAdminEmail(toAppointmentEmailData(booking), admin.name),
    {
      senderName: "Teamlypro",
      senderEmail: "notifications@teamlypro.com",
    }
  );
}

async function notifyTeamMember(booking: AppointmentFull, member: { email: string; name: string | null }) {
  await sendTemplateEmail(
    {
      email: member.email,
      name: member.name || "Team Member",
    },
    newAppointmentForStaffEmail(toAppointmentEmailData(booking), member.name),
    {
      senderName: "Teamlypro",
      senderEmail: "notifications@teamlypro.com",
    }
  );
}
