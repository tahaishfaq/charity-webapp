import mongoose from "mongoose";

const campaignSchema = new mongoose.Schema(
  {
    title: { type: String, required: true, trim: true },
    description: { type: String, required: true, trim: true },
    longDescription: { type: String, trim: true },
    category: {
      type: String,
      enum: ["Education", "Food Aid", "Emergency", "Health", "Community"],
      required: true,
    },
    goal: { type: Number, required: true, min: 1 },
    raised: { type: Number, default: 0, min: 0 },
    image: { type: String, trim: true },
    alt: { type: String, trim: true },
    isActive: { type: Boolean, default: true },
    featured: { type: Boolean, default: false },
    startDate: { type: Date, default: null },
    endDate: { type: Date, default: null },
  },
  { timestamps: true }
);

campaignSchema.index({ isActive: 1, createdAt: -1 });
campaignSchema.index({ featured: 1, isActive: 1 });

export const Campaign = mongoose.models?.Campaign || mongoose.model("Campaign", campaignSchema);
