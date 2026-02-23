import mongoose from "mongoose";

const donationSchema = new mongoose.Schema(
  {
    amount: { type: Number, required: true, min: 0 },
    currency: { type: String, default: "PKR" },
    paymentMethod: {
      type: String,
      enum: ["online", "jazzcash", "easypaisa", "bank_transfer"],
      required: true,
    },
    status: {
      type: String,
      enum: ["pending", "completed", "failed", "cancelled"],
      default: "pending",
    },
    userId: { type: mongoose.Schema.Types.ObjectId, ref: "User", default: null },
    donorEmail: { type: String, trim: true },
    donorName: { type: String, trim: true },
    stripeSessionId: { type: String, default: null },
    screenshot: { type: String, default: null },
    note: { type: String, trim: true },
    campaignId: { type: String, trim: true },
    adminNote: { type: String, trim: true },
  },
  { timestamps: true }
);

donationSchema.index({ userId: 1, createdAt: -1 });
donationSchema.index({ status: 1, createdAt: -1 });
donationSchema.index({ stripeSessionId: 1 }, { sparse: true });

export const Donation = mongoose.models?.Donation || mongoose.model("Donation", donationSchema);
