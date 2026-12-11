// Email building blocks. Each component returns both the HTML (table-based,
// inline-styled) and the plain-text rendering, so a template only describes
// its content once. Every string passed in is escaped here: callers pass raw
// user values, never pre-built HTML.

import { assetUrl, escapeHtml } from "./utils";

export type Block = { html: string; text: string };

/** Inline content for paragraphs: plain text, bold text or a link. */
export type Inline = string | { b: string } | { a: string; href: string };

export const colors = {
  page: "#F6F4F1",
  card: "#ffffff",
  sand: "#ded8ce",
  sandSoft: "#ede8e0",
  panel: "#faf8f5",
  text: "#141414",
  muted: "#5c5650",
  primary: "#4263eb",
  danger: "#c92a2a",
} as const;

export const FONT_STACK =
  "Inter, -apple-system, BlinkMacSystemFont, 'Segoe UI', Roboto, Helvetica, Arial, sans-serif";

function inlineHtml(parts: Inline[], linkColor: string = colors.primary) {
  return parts
    .map((part) => {
      if (typeof part === "string") return escapeHtml(part);
      if ("b" in part)
        return `<strong style="font-weight:600;color:${colors.text};" class="t-strong">${escapeHtml(part.b)}</strong>`;
      const nowrap = part.href.startsWith("tel:") ? "white-space:nowrap;" : "";
      return `<a href="${escapeHtml(part.href)}" style="color:${linkColor};text-decoration:underline;${nowrap}" class="t-link">${escapeHtml(part.a)}</a>`;
    })
    .join("");
}

function inlineText(parts: Inline[]) {
  return parts
    .map((part) => {
      if (typeof part === "string") return part;
      if ("b" in part) return part.b;
      return /^(mailto|tel):/.test(part.href)
        ? part.a
        : `${part.a} (${part.href})`;
    })
    .join("");
}

/** Escape and keep line breaks from user-entered multi-line text. */
function multiline(value: string) {
  return escapeHtml(value.trim()).replace(/\r?\n/g, "<br>");
}

export type BadgeName =
  | "confirmed"
  | "new-booking"
  | "cancelled"
  | "invite"
  | "new-member"
  | "key"
  | "security"
  | "mail"
  | "settings";

/** 56px round status icon shown at the top of the card. */
export function badge(name: BadgeName): Block {
  return {
    html: `<table role="presentation" border="0" cellpadding="0" cellspacing="0"><tr><td style="padding:0 0 20px 0;"><img src="${escapeHtml(assetUrl(`badge-${name}.png`))}" width="56" height="56" alt="" style="display:block;width:56px;height:56px;border:0;outline:none;text-decoration:none;"></td></tr></table>`,
    text: "",
  };
}

export function heading(text: string): Block {
  return {
    html: `<h1 class="t-strong" style="margin:0 0 12px 0;font-family:${FONT_STACK};font-size:24px;line-height:32px;font-weight:700;letter-spacing:-0.3px;color:${colors.text};">${escapeHtml(text)}</h1>`,
    text: text,
  };
}

export function paragraph(...parts: Inline[]): Block {
  return {
    html: `<p class="t-body" style="margin:0 0 16px 0;font-family:${FONT_STACK};font-size:16px;line-height:26px;color:${colors.text};">${inlineHtml(parts)}</p>`,
    text: inlineText(parts),
  };
}

/** Smaller, muted paragraph for secondary information. */
export function note(...parts: Inline[]): Block {
  return {
    html: `<p class="t-muted" style="margin:0 0 12px 0;font-family:${FONT_STACK};font-size:14px;line-height:22px;color:${colors.muted};">${inlineHtml(parts)}</p>`,
    text: inlineText(parts),
  };
}

/** Small section title, e.g. "Need to make a change?" */
export function subheading(text: string): Block {
  return {
    html: `<p class="t-strong" style="margin:0 0 6px 0;font-family:${FONT_STACK};font-size:15px;line-height:22px;font-weight:600;color:${colors.text};">${escapeHtml(text)}</p>`,
    text: text,
  };
}

export function spacer(height = 16): Block {
  return {
    html: `<div style="height:${height}px;line-height:${height}px;font-size:1px;">&nbsp;</div>`,
    text: "",
  };
}

export function divider(): Block {
  return {
    html: `<table role="presentation" width="100%" border="0" cellpadding="0" cellspacing="0"><tr><td style="padding:12px 0 24px 0;"><div class="b-divider" style="height:1px;line-height:1px;font-size:1px;background:${colors.sandSoft};border-top:1px solid ${colors.sandSoft};">&nbsp;</div></td></tr></table>`,
    text: "",
  };
}

/** Bulletproof button: VML for Outlook desktop, styled link everywhere else. */
export function button(label: string, href: string): Block {
  const safeHref = escapeHtml(href);
  const safeLabel = escapeHtml(label);
  const vmlWidth = Math.max(160, Math.round(label.length * 9.5 + 56));
  return {
    html: `<table role="presentation" border="0" cellpadding="0" cellspacing="0" class="btn-table" style="margin:8px 0 24px 0;"><tr><td align="center" bgcolor="${colors.primary}" style="border-radius:10px;background:${colors.primary};">
<!--[if mso]><v:roundrect xmlns:v="urn:schemas-microsoft-com:vml" xmlns:w="urn:schemas-microsoft-com:office:word" href="${safeHref}" style="height:48px;v-text-anchor:middle;width:${vmlWidth}px;" arcsize="21%" stroke="f" fillcolor="${colors.primary}"><w:anchorlock/><center style="color:#ffffff;font-family:Arial,sans-serif;font-size:16px;font-weight:bold;">${safeLabel}</center></v:roundrect><![endif]-->
<!--[if !mso]><!--><a href="${safeHref}" class="btn-a" style="display:inline-block;padding:14px 28px;font-family:${FONT_STACK};font-size:16px;line-height:20px;font-weight:600;color:#ffffff;text-decoration:none;border-radius:10px;background:${colors.primary};mso-hide:all;">${safeLabel}</a><!--<![endif]-->
</td></tr></table>`,
    text: `${label}: ${href}`,
  };
}

export type DetailRow = {
  label: string;
  value: string;
  /** Optional muted second line under the value. */
  sub?: string;
  /** Optional link for the value (e.g. mailto:). */
  href?: string;
};

/** Key details (appointment, member, sender…) in a soft bordered panel. */
export function detailsTable(
  rows: Array<DetailRow | null | undefined | false>
): Block {
  const visible = rows.filter(Boolean) as DetailRow[];
  const htmlRows = visible
    .map((row, i) => {
      const border =
        i === visible.length - 1
          ? ""
          : `border-bottom:1px solid ${colors.sandSoft};`;
      const value = row.href
        ? `<a href="${escapeHtml(row.href)}" class="t-link" style="color:${colors.primary};text-decoration:none;">${escapeHtml(row.value)}</a>`
        : escapeHtml(row.value);
      const sub = row.sub
        ? `<br><span class="t-muted" style="font-size:14px;line-height:20px;font-weight:400;color:${colors.muted};">${escapeHtml(row.sub)}</span>`
        : "";
      return `<tr>
<td class="d-label t-muted b-row" valign="top" width="112" style="width:112px;padding:12px 12px 12px 20px;${border}font-family:${FONT_STACK};font-size:14px;line-height:22px;color:${colors.muted};">${escapeHtml(row.label)}</td>
<td class="d-value t-strong b-row" valign="top" style="padding:12px 20px 12px 0;${border}font-family:${FONT_STACK};font-size:15px;line-height:22px;font-weight:500;color:${colors.text};word-break:break-word;">${value}${sub}</td>
</tr>`;
    })
    .join("");

  const textRows = visible
    .map((row) => `${row.label}: ${row.value}${row.sub ? ` (${row.sub})` : ""}`)
    .join("\n");

  return {
    html: `<table role="presentation" width="100%" border="0" cellpadding="0" cellspacing="0" class="b-panel" style="margin:4px 0 24px 0;border:1px solid ${colors.sand};border-radius:12px;background:${colors.panel};border-collapse:separate;">${htmlRows}</table>`,
    text: textRows,
  };
}

/** Large one-time code, e.g. password reset. */
export function codeBox(code: string): Block {
  return {
    html: `<table role="presentation" width="100%" border="0" cellpadding="0" cellspacing="0" style="margin:4px 0 24px 0;"><tr><td align="center" class="b-panel" style="padding:22px 16px 22px 26px;border:1px dashed ${colors.sand};border-radius:12px;background:${colors.panel};">
<span class="t-strong" style="font-family:'SF Mono',SFMono-Regular,Menlo,Consolas,'Liberation Mono',monospace;font-size:34px;line-height:40px;font-weight:700;letter-spacing:10px;color:${colors.text};mso-line-height-rule:exactly;">${escapeHtml(code)}</span>
</td></tr></table>`,
    text: code,
  };
}

/** Quoted user-written text (client notes, contact messages). */
export function quote(text: string, label?: string): Block {
  const title = label
    ? `<p class="t-muted" style="margin:0 0 6px 0;font-family:${FONT_STACK};font-size:13px;line-height:18px;font-weight:600;color:${colors.muted};text-transform:uppercase;letter-spacing:0.6px;">${escapeHtml(label)}</p>`
    : "";
  return {
    html: `${title}<table role="presentation" width="100%" border="0" cellpadding="0" cellspacing="0" style="margin:0 0 24px 0;"><tr><td class="b-panel t-body" style="padding:16px 20px;border-left:3px solid ${colors.sand};background:${colors.panel};border-radius:0 10px 10px 0;font-family:${FONT_STACK};font-size:15px;line-height:24px;color:${colors.text};">${multiline(text)}</td></tr></table>`,
    text: `${label ? `${label}:\n` : ""}${text
      .trim()
      .split(/\r?\n/)
      .map((l) => `> ${l}`)
      .join("\n")}`,
  };
}

export function signOff(): Block {
  return {
    html: `<p class="t-body" style="margin:8px 0 0 0;font-family:${FONT_STACK};font-size:16px;line-height:26px;color:${colors.text};">— The Teamlypro team</p>`,
    text: "— The Teamlypro team",
  };
}

/** Wrap an already-built HTML string (legacy bodies). Not escaped. */
export function rawHtml(html: string, text = ""): Block {
  return { html, text };
}
