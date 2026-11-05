import mongoose from 'mongoose';

const contactSchema = new mongoose.Schema({
  name: {
    type: String,
    required: [true, 'Contact name is required'],
    trim: true
  },
  phone: {
    type: String,
    default: '',
    trim: true
  },
  email: {
    type: String,
    default: '',
    trim: true,
    lowercase: true
  },
  area: {
    type: String,
    default: '',
    trim: true
  },
  tag: {
    type: String,
    default: 'Customer',
    trim: true
  },
  source: {
    type: String,
    enum: ['Manual', 'CSV Import', 'QR Redemption'],
    default: 'Manual'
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

export const Contact = mongoose.model('Contact', contactSchema);
