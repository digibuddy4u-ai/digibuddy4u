import crypto from 'crypto';
import { ENV } from '../config/env.js';
import { isDbConnected } from '../config/db.js';
import WhatsAppEvent from '../models/WhatsAppEvent.js';
import LeadActivity from '../models/LeadActivity.js';

/**
 * Constant-time string comparison to prevent timing side-channel attacks.
 */
function safeCompare(a, b) {
  const bufA = Buffer.from(String(a || ''), 'utf8');
  const bufB = Buffer.from(String(b || ''), 'utf8');
  if (bufA.length !== bufB.length || bufA.length === 0) return false;
  return crypto.timingSafeEqual(bufA, bufB);
}

/**
 * Verifies Meta's X-Hub-Signature-256 HMAC-SHA256 header against the raw request body.
 */
function verifyMetaSignature(rawBody, signatureHeader, appSecret) {
  if (!appSecret || !rawBody || !signatureHeader) return false;
  const headerStr = String(signatureHeader).trim();
  if (!headerStr.startsWith('sha256=')) return false;

  const expectedHex = crypto
    .createHmac('sha256', appSecret)
    .update(rawBody)
    .digest('hex');

  return safeCompare(headerStr, `sha256=${expectedHex}`);
}

/**
 * GET /api/whatsapp/webhook
 * Handles Meta WhatsApp Cloud API webhook verification challenge.
 */
export function verifyWhatsAppWebhook(req, res) {
  const mode = req.query['hub.mode'];
  const token = req.query['hub.verify_token'];
  const challenge = req.query['hub.challenge'];

  if (!ENV.WHATSAPP_VERIFY_TOKEN) {
    return res.status(503).json({
      success: false,
      message: 'WHATSAPP_VERIFY_TOKEN is not configured on the server.',
    });
  }

  if (mode === 'subscribe' && challenge && safeCompare(token, ENV.WHATSAPP_VERIFY_TOKEN)) {
    return res.status(200).type('text/plain').send(String(challenge));
  }

  return res.status(403).json({
    success: false,
    message: 'Webhook verification failed.',
  });
}

/**
 * POST /api/whatsapp/webhook
 * Validates Meta webhook signature and processes incoming messages & delivery statuses.
 */
export async function handleWhatsAppWebhook(req, res) {
  // Always fail closed if App Secret is not configured
  if (!ENV.WHATSAPP_APP_SECRET) {
    return res.status(503).json({
      success: false,
      message: 'WHATSAPP_APP_SECRET is not configured on the server.',
    });
  }

  const signature = req.get('X-Hub-Signature-256');
  const isValid = verifyMetaSignature(req.rawBody, signature, ENV.WHATSAPP_APP_SECRET);

  if (!isValid) {
    return res.status(401).json({
      success: false,
      message: 'Invalid webhook signature.',
    });
  }

  const body = req.body;
  if (!body || body.object !== 'whatsapp_business_account') {
    return res.status(200).send('IGNORED');
  }

  // Acknowledge immediately to Meta while persisting events cleanly
  res.status(200).json({ status: 'EVENT_RECEIVED' });

  // Process entries asynchronously after acknowledging
  setImmediate(async () => {
    try {
      const entries = Array.isArray(body.entry) ? body.entry : [];

      for (const entry of entries) {
        const changes = Array.isArray(entry.changes) ? entry.changes : [];

        for (const change of changes) {
          if (change.field !== 'messages') continue;
          const value = change.value || {};
          const phoneNumberId = value.metadata?.phone_number_id || '';
          const contacts = Array.isArray(value.contacts) ? value.contacts : [];
          const contactMap = new Map(
            contacts.map((c) => [c.wa_id, c.profile?.name || ''])
          );

          // 1. Incoming customer messages
          const messages = Array.isArray(value.messages) ? value.messages : [];
          for (const msg of messages) {
            const eventTs = msg.timestamp
              ? new Date(Number(msg.timestamp) * 1000)
              : new Date();
            const textBody =
              msg.text?.body ||
              msg.button?.text ||
              msg.interactive?.button_reply?.title ||
              msg.interactive?.list_reply?.title ||
              '';

            if (isDbConnected()) {
              await WhatsAppEvent.create({
                eventType: 'incoming_message',
                wamid: msg.id || '',
                phoneNumberId,
                contactWaId: msg.from || '',
                contactName: contactMap.get(msg.from) || '',
                messageType: msg.type || 'unknown',
                textBody: String(textBody).slice(0, 2000),
                eventTimestamp: eventTs,
                rawPayload: msg,
              }).catch(() => {});
            }
          }

          // 2. Outgoing message delivery statuses (sent, delivered, read, failed)
          const statuses = Array.isArray(value.statuses) ? value.statuses : [];
          for (const st of statuses) {
            const statusVal = String(st.status || '').toLowerCase();
            const eventTs = st.timestamp
              ? new Date(Number(st.timestamp) * 1000)
              : new Date();
            const errDetails =
              Array.isArray(st.errors) && st.errors.length > 0 ? st.errors : null;

            if (isDbConnected()) {
              await WhatsAppEvent.create({
                eventType: 'message_status',
                wamid: st.id || '',
                phoneNumberId,
                contactWaId: st.recipient_id || '',
                status: ['sent', 'delivered', 'read', 'failed', 'deleted', 'warning'].includes(statusVal)
                  ? statusVal
                  : '',
                errorDetails: errDetails,
                eventTimestamp: eventTs,
                rawPayload: st,
              }).catch(() => {});

              // Sync real delivery receipt status onto matching PDF LeadActivity record
              if (st.id) {
                const statusUpdate = {
                  'metadata.deliveryStatus': statusVal,
                  'metadata.lastWebhookAt': new Date().toISOString(),
                };
                if (statusVal === 'delivered') {
                  statusUpdate['metadata.deliveredAt'] = eventTs.toISOString();
                } else if (statusVal === 'read') {
                  statusUpdate['metadata.readAt'] = eventTs.toISOString();
                } else if (statusVal === 'failed' && errDetails) {
                  statusUpdate['metadata.error'] =
                    errDetails[0]?.error_data?.details ||
                    errDetails[0]?.message ||
                    errDetails[0]?.title ||
                    'Delivery failed';
                }

                await LeadActivity.findOneAndUpdate(
                  { 'metadata.messageId': st.id },
                  { $set: statusUpdate }
                ).catch(() => {});
              }
            }
          }
        }
      }
    } catch (err) {
      console.error('WhatsApp webhook processing error:', err.message);
    }
  });
}
