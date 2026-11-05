import mongoose from 'mongoose';

const redemptionSchema = new mongoose.Schema({
  campaignId: {
    type: mongoose.Schema.Types.ObjectId,
    ref: 'OfferCampaign',
    required: true,
    index: true
  },
  campaignName: {
    type: String,
    required: true
  },
  subOfferId: {
    type: String,
    default: null
  },
  subOfferTitle: {
    type: String,
    default: ''
  },
  discountSummary: {
    type: String,
    default: ''
  },
  customerName: {
    type: String,
    required: [true, 'Customer name is required'],
    trim: true
  },
  customerEmail: {
    type: String,
    required: [true, 'Customer email is required'],
    trim: true,
    lowercase: true
  },
  customerPhone: {
    type: String,
    required: [true, 'Customer mobile number is required'],
    trim: true
  },
  customerAddress: {
    type: String,
    required: [true, 'Customer location / area address is required'],
    trim: true
  },
  voucherCode: {
    type: String,
    required: true,
    unique: true,
    index: true,
    uppercase: true
  },
  status: {
    type: String,
    enum: ['Claimed', 'Verified', 'Used'],
    default: 'Claimed'
  },
  redeemedAt: {
    type: Date,
    default: Date.now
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

export const Redemption = mongoose.model('Redemption', redemptionSchema);
