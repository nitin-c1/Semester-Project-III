import mongoose from 'mongoose';

const campaignSchema = new mongoose.Schema({
  title: {
    type: String,
    required: true,
    trim: true
  },
  prompt: {
    type: String,
    default: ''
  },
  message: {
    type: String,
    required: true
  },
  channel: {
    type: String,
    enum: ['WhatsApp', 'SMS', 'Email', 'Instagram'],
    default: 'WhatsApp'
  },
  model: {
    type: String,
    default: 'OpenRouter AI'
  },
  totalRecipients: {
    type: Number,
    default: 0
  },
  recipients: {
    type: Array,
    default: []
  },
  status: {
    type: String,
    enum: ['Sent', 'Scheduled', 'Draft', 'Failed'],
    default: 'Sent'
  },
  scheduleDate: {
    type: String,
    default: 'Now'
  }
}, {
  timestamps: true,
  toJSON: {
    virtuals: true,
    transform: (doc, ret) => {
      ret.id = ret._id.toString();
      delete ret.__v;
      return ret;
    }
  }
});

export const Campaign = mongoose.model('Campaign', campaignSchema);
