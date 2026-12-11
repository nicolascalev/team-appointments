// Email shell: hidden preheader, logo header, white card and footer.
// Table-based and inline-styled so it renders in Gmail, Apple Mail and
// Outlook; the <style> block only adds progressive enhancements (mobile
// tweaks and dark-mode colors for clients that support them).

import { Block, colors, FONT_STACK } from "./components";
import { assetUrl, escapeHtml, SITE_URL } from "./utils";

export type EmailType = "transactional" | "marketing";

export type LayoutOptions = {
  /** Used as the document <title>. */
  title: string;
  /** Inbox preview text shown after the subject line. */
  preheader?: string;
  /** Why the recipient got this email, shown in the footer. */
  reason?: string;
  emailType?: EmailType;
};

/** A file attached to an email; `content` is base64 (Brevo's format). */
export type EmailAttachment = { name: string; content: string };

export type RenderedEmail = {
  subject: string;
  html: string;
  text: string;
  attachments?: EmailAttachment[];
};

// Pads the preheader so clients don't pull body text into the inbox preview.
const PREHEADER_FILLER = "&#847;&zwnj;&nbsp;&#8199;&#65279;".repeat(60);

const UNSUBSCRIBE_URL = "{{ unsubscribe }}"; // replaced by Brevo

export function renderLayout(bodyHtml: string, options: LayoutOptions) {
  const { title, preheader, reason, emailType = "transactional" } = options;

  const preheaderHtml = preheader
    ? `<div style="display:none;font-size:1px;line-height:1px;max-height:0;max-width:0;opacity:0;overflow:hidden;mso-hide:all;color:${colors.page};">${escapeHtml(preheader)}${PREHEADER_FILLER}</div>`
    : "";

  const reasonHtml = reason
    ? `<p class="t-muted" style="margin:0 0 8px 0;">${escapeHtml(reason)}</p>`
    : "";

  const unsubscribeHtml =
    emailType === "marketing"
      ? `<p class="t-muted" style="margin:0 0 8px 0;"><a href="${UNSUBSCRIBE_URL}" class="t-muted" style="color:${colors.muted};text-decoration:underline;">Unsubscribe</a></p>`
      : "";

  return `<!DOCTYPE html>
<html lang="en" dir="ltr" xmlns="http://www.w3.org/1999/xhtml" xmlns:v="urn:schemas-microsoft-com:vml" xmlns:o="urn:schemas-microsoft-com:office:office">
<head>
<meta charset="utf-8">
<meta name="viewport" content="width=device-width, initial-scale=1">
<meta http-equiv="X-UA-Compatible" content="IE=edge">
<meta name="x-apple-disable-message-reformatting">
<meta name="format-detection" content="telephone=no,address=no,email=no,date=no,url=no">
<meta name="color-scheme" content="light dark">
<meta name="supported-color-schemes" content="light dark">
<title>${escapeHtml(title)}</title>
<!--[if mso]>
<noscript><xml><o:OfficeDocumentSettings><o:AllowPNG/><o:PixelsPerInch>96</o:PixelsPerInch></o:OfficeDocumentSettings></xml></noscript>
<style>table,td,p,a,span,h1{font-family:Arial,Helvetica,sans-serif !important;}</style>
<![endif]-->
<!--[if !mso]><!-->
<link href="https://fonts.googleapis.com/css2?family=Inter:wght@400;500;600;700&display=swap" rel="stylesheet">
<!--<![endif]-->
<style>
:root{color-scheme:light dark;supported-color-schemes:light dark;}
html,body{margin:0 !important;padding:0 !important;width:100% !important;}
body{-webkit-text-size-adjust:100%;-ms-text-size-adjust:100%;}
table,td{mso-table-lspace:0pt;mso-table-rspace:0pt;}
img{-ms-interpolation-mode:bicubic;border:0;outline:none;text-decoration:none;}
a[x-apple-data-detectors]{color:inherit !important;text-decoration:none !important;font-size:inherit !important;font-family:inherit !important;font-weight:inherit !important;line-height:inherit !important;}
u + #body a{color:inherit;text-decoration:none;}
@media only screen and (max-width:520px){
  .outer{padding:20px 12px !important;}
  .card{padding:32px 24px !important;border-radius:14px !important;}
  .btn-table{width:100% !important;}
  .btn-a{display:block !important;text-align:center !important;}
  .d-label{display:block !important;width:auto !important;padding:12px 16px 0 16px !important;border-bottom:0 !important;font-size:13px !important;line-height:18px !important;}
  .d-value{display:block !important;padding:2px 16px 12px 16px !important;}
}
@media (prefers-color-scheme: dark){
  .bg-page{background:#171513 !important;}
  .card{background:#211e1b !important;border-color:#3a3531 !important;}
  .b-panel{background:#2a2622 !important;border-color:#3a3531 !important;}
  .b-row{border-color:#3a3531 !important;}
  .b-divider{background:#3a3531 !important;border-color:#3a3531 !important;}
  .t-strong,.t-body,.t-brand{color:#f3efe9 !important;}
  .t-muted{color:#b3aba1 !important;}
  .t-link{color:#91a7ff !important;}
}
[data-ogsc] .t-strong,[data-ogsc] .t-body,[data-ogsc] .t-brand{color:#f3efe9 !important;}
[data-ogsc] .t-muted{color:#b3aba1 !important;}
[data-ogsc] .t-link{color:#91a7ff !important;}
[data-ogsb] .bg-page{background:#171513 !important;}
[data-ogsb] .card{background:#211e1b !important;}
[data-ogsb] .b-panel{background:#2a2622 !important;}
</style>
</head>
<body id="body" class="bg-page" style="margin:0;padding:0;width:100%;background:${colors.page};word-spacing:normal;">
${preheaderHtml}
<table role="presentation" width="100%" border="0" cellpadding="0" cellspacing="0" class="bg-page" bgcolor="${colors.page}" style="background:${colors.page};">
<tr>
<td align="center" class="outer" style="padding:32px 16px 40px 16px;">
<!--[if mso]><table role="presentation" align="center" width="600" border="0" cellpadding="0" cellspacing="0"><tr><td><![endif]-->
<table role="presentation" class="container" width="100%" border="0" cellpadding="0" cellspacing="0" style="width:100%;max-width:600px;margin:0 auto;">
<tr>
<td style="padding:0 4px 20px 4px;">
<table role="presentation" border="0" cellpadding="0" cellspacing="0"><tr>
<td valign="middle" style="padding:0 10px 0 0;"><a href="${SITE_URL}" style="text-decoration:none;"><img src="${escapeHtml(assetUrl("logo.png"))}" width="32" height="32" alt="" style="display:block;width:32px;height:32px;border:0;border-radius:8px;"></a></td>
<td valign="middle" style="font-family:${FONT_STACK};font-size:19px;line-height:24px;font-weight:700;letter-spacing:-0.3px;"><a href="${SITE_URL}" class="t-brand" style="color:${colors.text};text-decoration:none;">Teamlypro</a></td>
</tr></table>
</td>
</tr>
<tr>
<td class="card" style="padding:40px 40px 36px 40px;background:${colors.card};border:1px solid ${colors.sand};border-radius:16px;">
${bodyHtml}
</td>
</tr>
<tr>
<td class="t-muted" style="padding:24px 4px 0 4px;font-family:${FONT_STACK};font-size:13px;line-height:20px;color:${colors.muted};">
<p class="t-muted" style="margin:0 0 8px 0;">Sent by <a href="${SITE_URL}" class="t-muted" style="color:${colors.muted};text-decoration:underline;">Teamlypro</a>, free scheduling for teams.</p>
${reasonHtml}${unsubscribeHtml}<p style="margin:0;"><a href="${SITE_URL}" class="t-muted" style="color:${colors.muted};text-decoration:underline;">teamlypro.com</a></p>
</td>
</tr>
</table>
<!--[if mso]></td></tr></table><![endif]-->
</td>
</tr>
</table>
</body>
</html>`;
}

/** Plain-text counterpart of the layout. */
export function renderTextLayout(bodyText: string, options: LayoutOptions) {
  const footer = [
    "--",
    "Sent by Teamlypro, free scheduling for teams.",
    options.reason,
    options.emailType === "marketing" ? `Unsubscribe: ${UNSUBSCRIBE_URL}` : "",
    SITE_URL,
  ]
    .filter(Boolean)
    .join("\n");
  return `Teamlypro\n\n${bodyText.trim()}\n\n${footer}\n`;
}

/** Render a list of blocks into a complete email. */
export function renderEmail(
  blocks: Block[],
  options: LayoutOptions & { subject: string }
): RenderedEmail {
  const html = renderLayout(blocks.map((b) => b.html).join("\n"), options);
  const text = renderTextLayout(
    blocks
      .map((b) => b.text)
      .filter(Boolean)
      .join("\n\n"),
    options
  );
  return { subject: options.subject, html, text };
}
