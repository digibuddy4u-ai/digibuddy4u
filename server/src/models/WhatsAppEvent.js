import mongoose from 'mongoose';

const whatsAppEventSchema = new mongoose.Schema(
  {
    eventType: {
      type: String,
      enum: ['incoming_message', 'message_status'],
      required: true,
      index: true,
    },
    wamid: {
      type: String,
      trim: true,
      index: true,
    },
    phoneNumberId: {
      type: String,
      trim: true,
    },
    contactWaId: {
      type: String,
      trim: true,
      index: true,
    },
    contactName: {
      type: String,
      trim: true,
      default: '',
    },
    messageType: {
      type: String,
      trim: true,
      default: '',
    },
    textBody: {
      type: String,
      default: '',
    },
    status: {
      type: String,
      enum: ['', 'sent', 'delivered', 'read', 'failed', 'deleted', 'warning'],
      default: '',
      index: true,
    },
    errorDetails: {
      type: mongoose.Schema.Types.Mixed,
      default: null,
    },
    eventTimestamp: {
      type: Date,
      default: Date.now,
    },
    rawPayload: {
      type: mongoose.Schema.Types.Mixed,
      default: {},
    },
  },
  {
    timestamps: true,
  }
);

whatsAppEventSchema.index({ wamid: 1, eventType: 1, status: 1 });
whatsAppEventSchema.index({ createdAt: -1 });

const WhatsAppEvent = mongoose.model('WhatsAppEvent', whatsAppEventSchema);
export default WhatsAppEvent;
