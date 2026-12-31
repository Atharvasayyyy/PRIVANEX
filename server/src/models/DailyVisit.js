import mongoose from 'mongoose'

const dailyVisitSchema = new mongoose.Schema(
  {
    date: {
      type: String,
      required: true,
      unique: true,
    },
    visitors: {
      type: [String],
      default: [],
    },
  },
  { timestamps: true },
)

export default mongoose.model('DailyVisit', dailyVisitSchema)
