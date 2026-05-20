import mongoose from 'mongoose';

const committeeSchema = new mongoose.Schema(
  {
    name: {
      type: String,
      required: [true, 'Committee name is required'],
      trim: true,
      maxlength: 120,
    },
    description: {
      type: String,
      trim: true,
      maxlength: 500,
      default: '',
    },
    creator: {
      type: String,
      required: true,
      trim: true,
    },
    createdBy: {
      type: mongoose.Schema.Types.ObjectId,
      ref: 'Admin',
    },
    members: {
      type: Number,
      default: 0,
      min: 0,
    },
    maxMembers: {
      type: Number,
      default: 20,
      min: 1,
    },
    monthlyAmount: {
      type: Number,
      required: [true, 'Monthly amount is required'],
      min: 1,
    },
    durationMonths: {
      type: Number,
      default: 12,
      min: 1,
    },
    progress: {
      type: Number,
      default: 0,
      min: 0,
      max: 100,
    },
    status: {
      type: String,
      enum: ['active', 'pending', 'paused'],
      default: 'active',
    },
  },
  { timestamps: true }
);

const Committee = mongoose.model('Committee', committeeSchema);
export default Committee;
