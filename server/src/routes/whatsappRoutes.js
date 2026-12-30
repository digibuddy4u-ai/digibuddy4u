import express from 'express';
import {
  verifyWhatsAppWebhook,
  handleWhatsAppWebhook,
} from '../controllers/whatsappWebhookController.js';

const router = express.Router();

// Meta WhatsApp Cloud API webhook verification & event intake
router.get('/webhook', verifyWhatsAppWebhook);
router.post('/webhook', handleWhatsAppWebhook);

export default router;
