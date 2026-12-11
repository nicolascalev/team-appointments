import { renderLayout } from "./emails/layout";

/**
 * Wraps a pre-built HTML body in the Teamlypro email layout.
 * Prefer the templates in src/lib/emails/templates.ts for new emails: they
 * escape user values and include a preheader and plain-text version.
 */
function getEmailContent(
  emailType: "transactional" | "marketing",
  htmlBody: string,
  options?: { title?: string; preheader?: string; reason?: string }
) {
  return renderLayout(htmlBody, {
    title: options?.title ?? "Teamlypro",
    preheader: options?.preheader,
    reason: options?.reason,
    emailType,
  });
}

export default getEmailContent;
