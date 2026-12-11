"use server";

import { getCurrentUser } from "@/actions/auth";
import { prisma } from "@/lib/prisma";
import { tryCatch } from "@/lib/try-catch";
import { Service, Team, TeamRole, User } from "../../prisma/generated";
import { AvailabilityInput, BlockOff } from "@/lib/types";
import { revalidatePath } from "next/cache";
import { sendTemplateEmail } from "@/lib/sendEmail";
import { memberSettingsUpdatedEmail } from "@/lib/emails/templates";
import { parseInTimeZone } from "@/lib/timezone";

export async function getTeamMember(teamMemberId: string) {
  const { data: currentUserCanUpdate, error: errorCurrentUserCanUpdate } =
    await tryCatch(currentUserIsAdminOfMember(teamMemberId));

  if (errorCurrentUserCanUpdate || !currentUserCanUpdate?.data) {
    return {
      data: null,
      error: errorCurrentUserCanUpdate ?? currentUserCanUpdate?.error ?? "Unauthorized",
    };
  }

  const { data: teamMember, error: teamMemberError } = await tryCatch(
    prisma.teamMember.findUnique({
      where: { id: teamMemberId },
      include: {
        team: {
          include: {
            businessHours: true,
            services: true,
          },
        },
        blockOffs: {
          where: {
            end: {
              gt: new Date(),
            },
          },
          orderBy: {
            start: "asc",
          },
        },
        services: true,
        user: true,
        availability: true,
      },
    })
  );

  if (teamMemberError) {
    return { data: null, error: teamMemberError };
  }

  return { data: teamMember, error: null };
}

// this function checks if the current user is an admin of the team member
export async function currentUserIsAdminOfMember(teamMemberId: string) {
  const { data: user, error: getCurrentUserError } =
    await tryCatch(getCurrentUser());
  if (getCurrentUserError || !user) {
    return { data: null, error: "Unauthorized" };
  }

  if (!user.currentSessionTeamId) {
    return { data: null, error: "No current session team" };
  }

  const { data: currentUserTeamMember, error: currentUserTeamMemberError } =
    await tryCatch(
      prisma.teamMember.findUnique({
        where: {
          userId_teamId: {
            userId: user.id,
            teamId: user.currentSessionTeamId,
          },
          role: TeamRole.ADMIN,
        },
      })
    );

  if (currentUserTeamMemberError || !currentUserTeamMember) {
    return { data: null, error: "Unauthorized" };
  }

  const { data: teamMember, error: teamMemberError } = await tryCatch(
    // check if the current user is an admin of the team member
    prisma.teamMember.findUnique({
      where: { id: teamMemberId, teamId: currentUserTeamMember.teamId },
    })
  );

  if (teamMemberError || !teamMember) {
    return { data: null, error: "Team member not found" };
  }

  return { data: teamMember, error: null };
}

export async function updateTeamMember(
  teamMemberId: string,
  data: {
    isActive: boolean;
    role: TeamRole;
    isSchedulable: boolean;
    availability: AvailabilityInput[];
    blockOffs: BlockOff[];
    services: Service[];
  }
) {
  const { data: currentUserCanUpdate, error: errorCurrentUserCanUpdate } =
    await tryCatch(currentUserIsAdminOfMember(teamMemberId));

  if (errorCurrentUserCanUpdate || !currentUserCanUpdate?.data) {
    return { data: null, error: "Unauthorized" };
  }

  const { data: updatedTeamMember, error: updateError } = await tryCatch(
    prisma.teamMember.update({
      where: { id: teamMemberId },
      data: {
        isActive: data.isActive,
        role: data.role,
        isSchedulable: data.isSchedulable,
        // Delete existing availability and blockOffs
        availability: {
          deleteMany: {},
        },
        // Unlink all services
        services: {
          set: [],
        },
      },
      include: {
        team: true,
      },
    })
  );

  if (updateError) {
    return { data: null, error: "Error updating team member" };
  }

  // Create new availability records
  const { error: availabilityError } = await tryCatch(
    prisma.employeeAvailability.createMany({
      data: data.availability.map((avail) => ({
        ...avail,
        teamMemberId,
      })),
    })
  );

  if (availabilityError) {
    return { data: null, error: "Error updating schedule" };
  }

  // Create new blockOff records
  const { error: blockOffsError } = await tryCatch(
    prisma.employeeBlockOff.createMany({
      data: data.blockOffs.map((blockOff) => ({
        teamMemberId,
        // The picker sends "YYYY-MM-DD HH:mm:ss" with no zone: that is a
        // wall-clock time in the team's timezone, not the server's (UTC).
        start: parseInTimeZone(blockOff.start, updatedTeamMember.team.timezone),
        end: parseInTimeZone(blockOff.end, updatedTeamMember.team.timezone),
        reason: blockOff.reason,
      })),
    })
  );

  if (blockOffsError) {
    return { data: null, error: "Error updating block offs" };
  }

  // Link new services
  const { error: servicesError } = await tryCatch(
    prisma.teamMember.update({
      where: { id: teamMemberId },
      data: {
        services: {
          connect: data.services.map((service) => ({ id: service.id })),
        },
      },
    })
  );

  const updatedMemberUser = await prisma.user.findUnique({
    where: { id: updatedTeamMember?.userId },
  });

  if (updatedMemberUser) {
    try {
      await notifyMemberUpdate(updatedMemberUser, updatedTeamMember?.team, {
        role: data.role,
        isActive: data.isActive,
        isSchedulable: data.isSchedulable,
        services: data.services.map((service) => service.name),
      });
    } catch (error) {
      console.error("Error sending notification to member", error);
    }
  }

  if (servicesError) {
    return { data: null, error: "Error updating services" };
  }

  await revalidatePath(`/admin`);
  return { data: updatedTeamMember, error: null };
}

export async function deleteBlockOff(blockOffId: string) {
  const { data: existingBlockOff } = await tryCatch(
    prisma.employeeBlockOff.findUnique({
      where: { id: blockOffId },
      select: { teamMemberId: true },
    })
  );
  if (!existingBlockOff) {
    return { data: null, error: "Block off not found" };
  }

  const { data: currentUserCanUpdate, error: errorCurrentUserCanUpdate } =
    await tryCatch(currentUserIsAdminOfMember(existingBlockOff.teamMemberId));

  if (errorCurrentUserCanUpdate || !currentUserCanUpdate?.data) {
    return { data: null, error: "Unauthorized" };
  }

  const { data: blockOff, error: blockOffError } = await tryCatch(
    prisma.employeeBlockOff.delete({
      where: { id: blockOffId },
    })
  );

  if (blockOffError) {
    return { data: null, error: "Error deleting block off" };
  }

  await revalidatePath(`/admin`);
  return { data: blockOff, error: null };
}

export async function updateMemberBio(teamMemberId: string, bio: string) {
  const { data: user } = await tryCatch(getCurrentUser());
  if (!user) {
    return { data: null, error: "Unauthorized" };
  }

  const { data: ownMembership } = await tryCatch(
    prisma.teamMember.findFirst({
      where: { id: teamMemberId, userId: user.id },
      select: { id: true },
    })
  );

  if (!ownMembership) {
    const { data: currentUserCanUpdate, error: errorCurrentUserCanUpdate } =
      await tryCatch(currentUserIsAdminOfMember(teamMemberId));

    if (errorCurrentUserCanUpdate || !currentUserCanUpdate?.data) {
      return { data: null, error: "Unauthorized" };
    }
  }

  const { data: updatedTeamMember, error: updateError } = await tryCatch(
    prisma.teamMember.update({
      where: { id: teamMemberId },
      data: {
        bio,
      },
    })
  );

  if (updateError) {
    return { data: null, error: "Error updating bio" };
  }

  return { data: updatedTeamMember, error: null };
}

async function notifyMemberUpdate(
  user: User,
  team: Team,
  settings?: {
    role: TeamRole;
    isActive: boolean;
    isSchedulable: boolean;
    services: string[];
  }
) {
  await sendTemplateEmail(
    { email: user.email, name: user.name || "Member" },
    memberSettingsUpdatedEmail({
      memberName: user.name,
      teamName: team.name,
      ...settings,
    }),
    {
      senderName: "Teamlypro",
      senderEmail: "notifications@teamlypro.com",
    }
  );
}
