"use server";

import { prisma } from "@/lib/prisma";
import { AppointmentStatus, TeamRole } from "../../prisma/generated";
import { tryCatch } from "@/lib/try-catch";
import { revalidatePath } from "next/cache";
import { getCurrentUser } from "./auth";
import { sendTemplateEmail } from "@/lib/sendEmail";
import {
  appointmentCancelledForAdminEmail,
  appointmentCancelledForStaffEmail,
  bookingCancelledForClientEmail,
  toAppointmentEmailData,
} from "@/lib/emails/templates";
import { AppointmentFull } from "@/lib/types";

/** UTC window covering the calendar month of `date` ("YYYY-MM-DD"), ±2 days. */
function monthRange(date: string) {
  const [year, month] = date.split("-").map(Number);
  const day = 24 * 60 * 60 * 1000;
  return {
    startOfMonth: new Date(Date.UTC(year, month - 1, 1) - 2 * day),
    endOfMonth: new Date(Date.UTC(year, month, 1) + 2 * day),
  };
}

export async function getAppointment(appointmentId: string) {
  const appointment = await prisma.appointment.findUnique({
    where: { id: appointmentId },
    include: {
      service: true,
      team: {
        include: {
          settings: true,
        },
      },
      teamMember: {
        include: {
          user: true,
        },
      },
      user: true,
    },
  });

  return appointment;
}

export async function cancelAppointment(appointmentId: string) {
  // First fetch the appointment with all related data
  const { data: appointmentData, error: fetchError } = await tryCatch(
    prisma.appointment.findUnique({
      where: { id: appointmentId },
      include: {
        service: true,
        team: {
          include: {
            settings: true,
          },
        },
        teamMember: {
          include: {
            user: true,
          },
        },
        user: true,
      },
    })
  );

  if (fetchError) {
    return { data: null, error: fetchError };
  }

  if (!appointmentData) {
    return { data: null, error: "Appointment not found" };
  }

  // Update the appointment status to cancelled
  const { data: appointment, error } = await tryCatch(
    prisma.appointment.update({
      where: { id: appointmentId },
      data: { status: AppointmentStatus.CANCELLED },
    })
  );

  if (error) {
    return { data: null, error };
  }

  // Notify team admins and team member about the cancellation
  try {
    await notifyTeamAboutCancellation(appointmentData as AppointmentFull);
  } catch (notificationError) {
    console.error(
      "Error sending cancellation notifications",
      notificationError
    );
  }

  // Confirm the cancellation to the client
  try {
    await notifyClientAboutCancellation(appointmentData as AppointmentFull);
  } catch (notificationError) {
    console.error(
      "Error sending cancellation confirmation to client",
      notificationError
    );
  }

  await revalidatePath("/confirmation/" + appointmentId);

  return { data: appointment, error };
}

export async function getTeamsEventsMonth(teams: string[], date: string) {
  // Get current user
  const { data: currentUser, error: userError } =
    await tryCatch(getCurrentUser());
  if (userError || !currentUser) {
    return {
      data: null,
      error: userError || new Error("User not authenticated"),
    };
  }

  // Validate that user belongs to the selected teams
  const { data: userTeamMemberships, error: membershipError } = await tryCatch(
    prisma.teamMember.findMany({
      where: {
        userId: currentUser.id,
        teamId: { in: teams },
        isActive: true,
      },
      select: {
        teamId: true,
        id: true,
      },
    })
  );

  if (membershipError) {
    return { data: null, error: membershipError };
  }

  const userTeamIds = userTeamMemberships.map((tm) => tm.teamId);
  const userTeamMemberIds = userTeamMemberships.map((tm) => tm.id);

  // Check if user has access to all requested teams
  if (userTeamIds.length !== teams.length) {
    return {
      data: null,
      error: new Error("User does not have access to all selected teams"),
    };
  }

  // The calendar month being viewed, padded by 2 days on each side so that
  // the first/last days are complete in every timezone (the calendar groups
  // events by day in the team's timezone on the client).
  const { startOfMonth, endOfMonth } = monthRange(date);

  // Fetch appointments for the month
  const { data: appointments, error: appointmentsError } = await tryCatch(
    prisma.appointment.findMany({
      where: {
        teamId: { in: teams },
        teamMemberId: { in: userTeamMemberIds }, // Only appointments assigned to the current user
        start: {
          gte: startOfMonth,
          lte: endOfMonth,
        },
        // status: {
        //   not: AppointmentStatus.CANCELLED,
        // },
      },
      include: {
        team: {
          include: {
            settings: true,
          },
        },
        teamMember: {
          include: {
            user: true,
          },
        },
        service: true,
        user: true, // Client information
      },
      orderBy: {
        start: "asc",
      },
    })
  );

  if (appointmentsError) {
    return { data: null, error: appointmentsError };
  }

  // Get blocks off for the current user in the selected teams for the month
  const { data: blockOffs, error: blockOffsError } = await tryCatch(
    prisma.employeeBlockOff.findMany({
      where: {
        teamMemberId: { in: userTeamMemberIds },
        start: {
          gte: startOfMonth,
          lte: endOfMonth,
        },
      },
      include: {
        teamMember: {
          include: {
            team: true,
            user: true,
          },
        },
      },
      orderBy: {
        start: "asc",
      },
    })
  );

  if (blockOffsError) {
    return { data: null, error: blockOffsError };
  }

  // Return both appointments and block offs
  return {
    data: {
      appointments,
      blockOffs,
    },
    error: null,
  };
}

export async function getTeamMembersEventsMonth(
  teamMembers: string[],
  date: string
) {
  // Get current user
  const { data: currentUser, error: userError } =
    await tryCatch(getCurrentUser());
  if (userError || !currentUser) {
    return {
      data: null,
      error: userError || new Error("User not authenticated"),
    };
  }

  // Check if the current user is an admin of the current session team and the members are from the same team
  const currentUserTeamMember = currentUser.memberOf.find(
    (m) => m.teamId === currentUser.currentSessionTeamId
  );
  if (!currentUserTeamMember || currentUserTeamMember.role !== TeamRole.ADMIN) {
    return {
      data: null,
      error: new Error("User is not an admin"),
    };
  }
  const { data: teamMembersData, error: teamMembersDataError } = await tryCatch(
    prisma.teamMember.findMany({
      where: {
        id: { in: teamMembers },
      },
    })
  );
  if (teamMembersDataError) {
    return { data: null, error: teamMembersDataError };
  }
  for (const teamMember of teamMembersData) {
    if (teamMember.teamId !== currentUser.currentSessionTeamId) {
      return {
        data: null,
        error: new Error(
          "User does not have access to the selected team members"
        ),
      };
    }
  }

  // The calendar month being viewed, padded by 2 days on each side so that
  // the first/last days are complete in every timezone (the calendar groups
  // events by day in the team's timezone on the client).
  const { startOfMonth, endOfMonth } = monthRange(date);

  // Fetch appointments for the month
  const { data: appointments, error: appointmentsError } = await tryCatch(
    prisma.appointment.findMany({
      where: {
        teamMemberId: { in: teamMembers },
        start: {
          gte: startOfMonth,
          lte: endOfMonth,
        },
      },
      include: {
        team: {
          include: {
            settings: true,
          },
        },
        teamMember: {
          include: {
            user: true,
          },
        },
        service: true,
        user: true, // Client information
      },
      orderBy: {
        start: "asc",
      },
    })
  );

  if (appointmentsError) {
    return { data: null, error: appointmentsError };
  }

  // Get blocks off for the selected team members for the month
  const { data: blockOffs, error: blockOffsError } = await tryCatch(
    prisma.employeeBlockOff.findMany({
      where: {
        teamMemberId: { in: teamMembers },
        start: {
          gte: startOfMonth,
          lte: endOfMonth,
        },
      },
      include: {
        teamMember: {
          include: {
            team: true,
            user: true,
          },
        },
      },
      orderBy: {
        start: "asc",
      },
    })
  );

  if (blockOffsError) {
    return { data: null, error: blockOffsError };
  }

  // Return both appointments and block offs
  return {
    data: {
      appointments,
      blockOffs,
    },
    error: null,
  };
}

async function notifyTeamAboutCancellation(booking: AppointmentFull) {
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

  // Notify team admins
  // An admin who is also the assigned member only gets the member email.
  const adminsToNotify = (teamAdmins ?? []).filter(
    (admin) => admin.id !== booking.teamMemberId
  );
  if (adminsToNotify.length > 0) {
    const adminNotificationPromises = adminsToNotify.map((admin) =>
      notifyAdminAboutCancellation(booking, admin.user)
    );
    await Promise.allSettled(adminNotificationPromises);
  }

  // Notify assigned team member
  if (booking.teamMember?.user) {
    await notifyTeamMemberAboutCancellation(booking, booking.teamMember.user);
  }
}

async function notifyAdminAboutCancellation(
  booking: AppointmentFull,
  admin: { email: string; name: string | null }
) {
  await sendTemplateEmail(
    {
      email: admin.email,
      name: admin.name || "Admin",
    },
    appointmentCancelledForAdminEmail(toAppointmentEmailData(booking), admin.name),
    {
      senderName: "Teamlypro",
      senderEmail: "notifications@teamlypro.com",
    }
  );
}

async function notifyTeamMemberAboutCancellation(
  booking: AppointmentFull,
  member: { email: string; name: string | null }
) {
  await sendTemplateEmail(
    {
      email: member.email,
      name: member.name || "Team Member",
    },
    appointmentCancelledForStaffEmail(toAppointmentEmailData(booking), member.name),
    {
      senderName: "Teamlypro",
      senderEmail: "notifications@teamlypro.com",
    }
  );
}

async function notifyClientAboutCancellation(booking: AppointmentFull) {
  await sendTemplateEmail(
    {
      email: booking.clientEmail,
      name: booking.clientName,
    },
    bookingCancelledForClientEmail(toAppointmentEmailData(booking)),
    {
      senderName: `${booking.team.name} via Teamlypro`,
      senderEmail: "notifications@teamlypro.com",
    }
  );
}
