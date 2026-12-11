// Development-only preview of the transactional email templates.
//   /api/email-preview                         -> index of all templates
//   /api/email-preview?template=teamInvite     -> rendered HTML
//   /api/email-preview?template=teamInvite&format=text -> plain-text version
//   /api/email-preview?template=bookingConfirmation&format=ics -> calendar attachment
// Never sends anything. Returns 404 in production.

import { emailPreviews } from "@/lib/emails/previews";
import { escapeHtml } from "@/lib/emails/utils";

export async function GET(request: Request) {
  if (process.env.NODE_ENV === "production") {
    return new Response("Not found", { status: 404 });
  }

  const { searchParams } = new URL(request.url);
  const name = searchParams.get("template");

  if (!name) {
    const rows = Object.entries(emailPreviews)
      .map(([key, preview]) => {
        const email = preview.render();
        return `<tr>
<td><a href="?template=${encodeURIComponent(key)}">${escapeHtml(key)}</a><br><a class="muted" href="?template=${encodeURIComponent(key)}&format=text">text</a></td>
<td>${escapeHtml(preview.description)}</td>
<td>${escapeHtml(preview.recipient)}</td>
<td><strong>${escapeHtml(email.subject)}</strong></td>
</tr>`;
      })
      .join("");
    return new Response(
      `<!DOCTYPE html><html><head><meta charset="utf-8"><title>Email previews</title>
<style>body{font-family:Inter,system-ui,sans-serif;background:#F6F4F1;color:#141414;padding:32px}
table{border-collapse:collapse;background:#fff;border:1px solid #ded8ce}
td,th{padding:10px 14px;border-bottom:1px solid #ede8e0;text-align:left;font-size:14px;vertical-align:top}
a{color:#4263eb}.muted{color:#5c5650;font-size:12px}</style></head>
<body><h1>Teamlypro email previews</h1>
<table><tr><th>Template</th><th>Trigger</th><th>Recipient</th><th>Subject</th></tr>${rows}</table></body></html>`,
      { headers: { "content-type": "text/html; charset=utf-8" } }
    );
  }

  const preview = emailPreviews[name];
  if (!preview) {
    return new Response(`Unknown template "${name}"`, { status: 404 });
  }

  const email = preview.render();
  if (searchParams.get("format") === "ics") {
    const attachment = email.attachments?.[0];
    if (!attachment) {
      return new Response("This template has no calendar attachment", { status: 404 });
    }
    return new Response(Buffer.from(attachment.content, "base64").toString("utf8"), {
      headers: {
        "content-type": "text/calendar; charset=utf-8",
        "content-disposition": `inline; filename="${attachment.name}"`,
      },
    });
  }

  if (searchParams.get("format") === "text") {
    return new Response(`Subject: ${email.subject}\n\n${email.text}`, {
      headers: { "content-type": "text/plain; charset=utf-8" },
    });
  }

  return new Response(email.html, {
    headers: { "content-type": "text/html; charset=utf-8" },
  });
}
