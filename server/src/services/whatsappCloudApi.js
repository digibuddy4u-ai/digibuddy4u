import { ENV } from '../config/env.js';

/**
 * Official Meta WhatsApp Business Cloud API Integration
 * Sends personalized package brochure PDFs from DigiBuddy4U's official
 * WhatsApp Business number (+91 63524 78028) directly to the customer's WhatsApp.
 *
 * Security: All API tokens and Phone Number IDs stay strictly on the backend.
 */

export function isWhatsAppCloudConfigured() {
  return Boolean(ENV.WHATSAPP_API_TOKEN && ENV.WHATSAPP_PHONE_NUMBER_ID);
}

/**
 * Normalizes a customer phone number to WhatsApp E.164 digits (no leading +).
 * 10-digit numbers default to India (+91).
 */
export function normalizeWhatsAppRecipient(rawNumber) {
  const digits = String(rawNumber || '').replace(/\D/g, '');
  if (!digits) return null;
  if (digits.length === 10) return `91${digits}`;
  if (digits.length === 11 && digits.startsWith('0')) return `91${digits.slice(1)}`;
  if (digits.length >= 11 && digits.length <= 15) return digits;
  return null;
}

/**
 * Uploads a PDF Buffer to Meta WhatsApp Media API and returns the temporary media ID.
 */
async function uploadPdfMediaToWhatsApp({ pdfBuffer, filename }) {
  const url = `https://graph.facebook.com/${ENV.WHATSAPP_API_VERSION}/${ENV.WHATSAPP_PHONE_NUMBER_ID}/media`;

  const formData = new FormData();
  formData.append('messaging_product', 'whatsapp');
  formData.append('type', 'application/pdf');
  formData.append(
    'file',
    new Blob([pdfBuffer], { type: 'application/pdf' }),
    filename
  );

  const response = await fetch(url, {
    method: 'POST',
    headers: {
      Authorization: `Bearer ${ENV.WHATSAPP_API_TOKEN}`,
    },
    body: formData,
  });

  const payload = await response.json().catch(() => ({}));
  if (!response.ok || !payload.id) {
    const errMsg =
      payload?.error?.message || `Meta Media API returned HTTP ${response.status}`;
    const err = new Error(errMsg);
    err.metaCode = payload?.error?.code;
    throw err;
  }

  return payload.id;
}

/**
 * Uploads and dispatches a personalized PDF brochure via WhatsApp Business Cloud API.
 * Uses an approved document message template when WHATSAPP_PDF_TEMPLATE_NAME is configured
 * (required by Meta for business-initiated messages outside the 24h customer window).
 */
export async function sendPersonalizedPdfViaWhatsApp({
  to,
  pdfBuffer,
  filename,
  businessName,
  packageName,
  packagePrice,
}) {
  if (!isWhatsAppCloudConfigured()) {
    return {
      sent: false,
      status: 'not_configured',
      error:
        'WhatsApp Business Cloud API credentials are not configured on the server yet. Please download your personalized PDF directly below.',
    };
  }

  const recipient = normalizeWhatsAppRecipient(to);
  if (!recipient) {
    return {
      sent: false,
      status: 'invalid_number',
      error: 'The provided WhatsApp number is invalid. Please enter a 10–15 digit phone number.',
    };
  }

  try {
    // Step 1: Upload personalized PDF bytes to Meta Media storage
    const mediaId = await uploadPdfMediaToWhatsApp({ pdfBuffer, filename });

    // Step 2: Build message payload (approved document template OR direct document message)
    const templateName = String(ENV.WHATSAPP_PDF_TEMPLATE_NAME || '').trim();
    const messagePayload = templateName
      ? {
          messaging_product: 'whatsapp',
          recipient_type: 'individual',
          to: recipient,
          type: 'template',
          template: {
            name: templateName,
            language: { code: ENV.WHATSAPP_TEMPLATE_LANGUAGE || 'en' },
            components: [
              {
                type: 'header',
                parameters: [
                  {
                    type: 'document',
                    document: {
                      id: mediaId,
                      filename,
                    },
                  },
                ],
              },
              {
                type: 'body',
                parameters: [
                  { type: 'text', text: businessName },
                  { type: 'text', text: packageName },
                  { type: 'text', text: packagePrice },
                ],
              },
            ],
          },
        }
      : {
          messaging_product: 'whatsapp',
          recipient_type: 'individual',
          to: recipient,
          type: 'document',
          document: {
            id: mediaId,
            filename,
            caption: `Hi ${businessName}, here is your personalized DigiBuddy4U ${packageName} Package brochure (${packagePrice}).`,
          },
        };

    const messagesUrl = `https://graph.facebook.com/${ENV.WHATSAPP_API_VERSION}/${ENV.WHATSAPP_PHONE_NUMBER_ID}/messages`;
    const response = await fetch(messagesUrl, {
      method: 'POST',
      headers: {
        Authorization: `Bearer ${ENV.WHATSAPP_API_TOKEN}`,
        'Content-Type': 'application/json',
      },
      body: JSON.stringify(messagePayload),
    });

    const data = await response.json().catch(() => ({}));
    if (!response.ok) {
      return {
        sent: false,
        status: 'failed',
        metaCode: data?.error?.code,
        error:
          data?.error?.error_user_msg ||
          data?.error?.message ||
          `WhatsApp Cloud API returned HTTP ${response.status}`,
      };
    }

    return {
      sent: true,
      status: 'sent',
      mode: templateName ? 'template' : 'document',
      recipient,
      messageId: data?.messages?.[0]?.id || null,
      filename,
    };
  } catch (err) {
    return {
      sent: false,
      status: 'failed',
      metaCode: err?.metaCode,
      error: err?.message || 'Unexpected error while sending WhatsApp document.',
    };
  }
}
