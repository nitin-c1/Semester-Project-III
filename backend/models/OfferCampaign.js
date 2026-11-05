import mongoose from 'mongoose';

const subOfferSchema = new mongoose.Schema({
  title: { type: String, required: true },
  description: { type: String, default: '' },
  discountType: { type: String, enum: ['percentage', 'fixed'], default: 'percentage' },
  discountValue: { type: Number, required: true, default: 0 },
  minimumPurchaseAmount: { type: Number, default: null },
  maximumDiscountAmount: { type: Number, default: null },
  maxClaims: { type: Number, default: null },
  claimedCount: { type: Number, default: 0 },
  status: { type: String, enum: ['Active', 'Paused', 'Expired'], default: 'Active' },
  displayOrder: { type: Number, default: 1 }
}, { _id: true, timestamps: true });

const offerCampaignSchema = new mongoose.Schema({
  businessId: { type: String, default: 'biz_default' },
  businessName: { type: String, default: 'MarketMate Store' },
  name: { type: String, required: true, trim: true },
  description: { type: String, default: '' },
  startDate: { type: Date, default: null },
  expiryDate: { type: Date, default: null },
  maxTotalClaims: { type: Number, default: null },
  currentClaims: { type: Number, default: 0 },
  status: {
    type: String,
    enum: ['Active', 'Paused', 'Draft', 'Expired'],
    default: 'Active'
  },
  redemptionSlug: {
    type: String,
    required: true,
    unique: true,
    index: true,
    trim: true
  },
  subOffers: [subOfferSchema]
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

export const OfferCampaign = mongoose.model('OfferCampaign', offerCampaignSchema);
