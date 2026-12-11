import { NextRequest, NextResponse } from "next/server";
import {
  CLOUD_EVENT_TYPE_HEADER,
  parseScheduleEvent,
  ScheduleEventParseError,
} from "@vercel/schedules";
import { prisma } from "@/lib/prisma";
import { AppointmentStatus } from "../../../../../prisma/generated";
import { tryCatch } from "@/lib/try-catch";

/**
 * Marks appointments that have already ended as COMPLETED.
 *
 * In production this runs on Vercel Schedules (see the "update-appointments"
 * schedule in vercel.json). The schedule/v1beta trigger makes this function
 * private: only Vercel's scheduler can call it.
 *
 * For local development or a manual run you can still call it with the
 * CRON_TOKEN, either as `Authorization: Bearer <token>` or as
 * `{"token": "<token>"}` in the JSON body.
 */
export async function POST(request: NextRequest) {
  if (request.headers.has(CLOUD_EVENT_TYPE_HEADER)) {
    try {
      const metadata = await parseScheduleEvent(request);
      console.log(
        `[cron] ${metadata.name} run ${metadata.executionId} (scheduled ${metadata.scheduledAt})`
      );
    } catch (error) {
      if (error instanceof ScheduleEventParseError) {
        return NextResponse.json({ error: error.message }, { status: 400 });
      }
      throw error;
    }
    return completeEndedAppointments();
  }

  const cronToken = process.env.CRON_TOKEN;
  if (!cronToken) {
    return NextResponse.json(
      { error: "CRON_TOKEN environment variable is not configured" },
      { status: 500 }
    );
  }

  const bearer = request.headers.get("authorization")?.replace(/^Bearer\s+/i, "");
  const body = bearer ? null : await request.json().catch(() => null);
  const providedToken = bearer || body?.token;

  if (!providedToken || providedToken !== cronToken) {
    return NextResponse.json(
      { error: "Invalid or missing token" },
      { status: 401 }
    );
  }

  return completeEndedAppointments();
}

async function completeEndedAppointments() {
  // No lower bound: if a run is ever missed (scheduled runs are not retried),
  // the next one still catches up on everything that ended since.
  const result = await tryCatch(
    prisma.appointment.updateMany({
      where: {
        end: { lte: new Date() },
        status: {
          in: [AppointmentStatus.CONFIRMED, AppointmentStatus.RESCHEDULED],
        },
      },
      data: { status: AppointmentStatus.COMPLETED },
    })
  );

  if (result.error) {
    console.error("[cron] update-appointments failed:", result.error);
    return NextResponse.json({ error: result.error.message }, { status: 500 });
  }

  return NextResponse.json({
    success: true,
    message: `Successfully updated ${result.data.count} appointment(s) to COMPLETED status`,
    count: result.data.count,
  });
}
