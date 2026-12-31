import mongoose from 'mongoose'

const earlyAccessSignupSchema = new mongoose.Schema(
  {
    name: {
      type: String,
      required: true,
      trim: true,
      maxlength: 120,
    },
    email: {
      type: String,
      required: true,
      trim: true,
      lowercase: true,
      maxlength: 254,
      unique: true,
    },
    phone: {
      type: String,
      trim: true,
      maxlength: 32,
      default: '',
    },
    workspace: {
      type: String,
      required: true,
      enum: ['chatgpt', 'claude', 'gemini'],
    },
    otherProductsUpdates: {
      type: Boolean,
      required: true,
      default: false,
    },
  },
  { timestamps: true },
)

export default mongoose.model('EarlyAccessSignup', earlyAccessSignupSchema)
