import axios from 'axios';
import getEmailContent from './getEmailContent';
import type { EmailAttachment, RenderedEmail } from './emails/layout';

interface EmailRecipient {
  email: string;
  name?: string;
}

interface BrevoEmailRequest {
  sender: {
    name: string;
    email: string;
  };
  to: EmailRecipient[];
  subject: string;
  htmlContent: string;
  textContent?: string;
  replyTo?: EmailRecipient;
  attachment?: EmailAttachment[];
}

interface SendEmailOptions {
  to: EmailRecipient | EmailRecipient[];
  subject: string;
  /** Body HTML, wrapped in the Teamlypro email layout before sending. */
  htmlBody?: string;
  /** A complete HTML document (e.g. from src/lib/emails/templates), sent as is. */
  html?: string;
  /** Plain-text alternative. */
  textContent?: string;
  replyTo?: EmailRecipient;
  /** Files to attach (base64 content), e.g. .ics calendar invites. */
  attachments?: EmailAttachment[];
  emailType?: 'transactional' | 'marketing';
  senderName?: string;
  senderEmail?: string;
}

interface SenderOptions {
  senderName?: string;
  senderEmail?: string;
  replyTo?: EmailRecipient;
}

export async function sendEmail({
  to,
  subject,
  htmlBody = '',
  html,
  textContent,
  replyTo,
  attachments,
  emailType = 'transactional',
  senderName = 'Teamlypro',
  senderEmail = 'notifications@teamlypro.com'
}: SendEmailOptions) {
  try {
    const apiKey = process.env.BREVO_API_KEY;
    
    if (!apiKey) {
      throw new Error('BREVO_API_KEY environment variable is not set');
    }

    // Ensure to is always an array
    const recipients = Array.isArray(to) ? to : [to];

    // Use the complete document if given, otherwise wrap the body in the layout
    const fullHtmlContent = html ?? getEmailContent(emailType, htmlBody);

    const emailData: BrevoEmailRequest = {
      sender: {
        name: senderName,
        email: senderEmail
      },
      to: recipients,
      subject,
      htmlContent: fullHtmlContent,
      ...(textContent ? { textContent } : {}),
      ...(replyTo ? { replyTo } : {}),
      ...(attachments?.length ? { attachment: attachments } : {})
    };

    const response = await axios.post('https://api.brevo.com/v3/smtp/email', emailData, {
      headers: {
        'accept': 'application/json',
        'api-key': apiKey,
        'content-type': 'application/json'
      }
    });

    return { success: true, data: response.data };
  } catch (error) {
    console.error('Error sending email:', error);
    
    if (axios.isAxiosError(error)) {
      const errorMessage = error.response?.data 
        ? `Brevo API error: ${error.response.status} - ${JSON.stringify(error.response.data)}`
        : error.message;
      return { 
        success: false, 
        error: errorMessage
      };
    }
    
    return { 
      success: false, 
      error: error instanceof Error ? error.message : 'Unknown error occurred' 
    };
  }
}

// Convenience function for transactional emails
export async function sendTransactionalEmail(
  to: EmailRecipient | EmailRecipient[],
  subject: string,
  htmlBody: string,
  options?: SenderOptions
) {
  return sendEmail({
    to,
    subject,
    htmlBody,
    emailType: 'transactional',
    ...options
  });
}

// Convenience function for marketing emails
export async function sendMarketingEmail(
  to: EmailRecipient | EmailRecipient[],
  subject: string,
  htmlBody: string,
  options?: SenderOptions
) {
  return sendEmail({
    to,
    subject,
    htmlBody,
    emailType: 'marketing',
    ...options
  });
}

// Send a rendered template from src/lib/emails/templates ({ subject, html, text })
export async function sendTemplateEmail(
  to: EmailRecipient | EmailRecipient[],
  email: RenderedEmail,
  options?: SenderOptions
) {
  return sendEmail({
    to,
    subject: email.subject,
    html: email.html,
    textContent: email.text,
    attachments: email.attachments,
    emailType: 'transactional',
    ...options
  });
}
