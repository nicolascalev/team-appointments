"use server";

import { sendTemplateEmail } from "@/lib/sendEmail";
import { contactFormSubmissionEmail } from "@/lib/emails/templates";
import { contactFormSchema } from "@/lib/validation-schemas";
import { z } from "zod";
export async function submitContactForm(
  data: z.infer<typeof contactFormSchema>
) {
  // Validate the data
  const validatedData = contactFormSchema.parse(data);

  // Send the email (reply-to is the sender, so support can just hit reply)
  const emailResult = await sendTemplateEmail(
    {
      email: "nicolascalevg@gmail.com",
      name: "Teamlypro Support",
    },
    contactFormSubmissionEmail({
      name: validatedData.name,
      email: validatedData.email,
      message: validatedData.message,
      submittedAt: new Date(),
    }),
    {
      senderName: "Teamlypro",
      senderEmail: "notifications@teamlypro.com",
      replyTo: { email: validatedData.email, name: validatedData.name },
    }
  );

  if (!emailResult.success) {
    throw new Error(emailResult.error || "Failed to send email");
  }

  return { success: true, message: "Message sent successfully!" };
}
