import mongoose from "mongoose";

const userSchema = new mongoose.Schema(
  {
    name: { type: String, trim: true },
    email: { type: String, required: true, unique: true, lowercase: true, trim: true },
    passwordHash: { type: String, required: true },
    role: { type: String, enum: ["donor", "admin"], default: "donor" },
    emailVerified: { type: Date, default: null },
    emailVerificationOtp: { type: String, default: null },
    emailVerificationOtpExpiresAt: { type: Date, default: null },
    image: { type: String, default: null },
    address: { type: String, trim: true },
    phone: { type: String, trim: true },
  },
  { timestamps: true }
);

export const User = mongoose.models?.User || mongoose.model("User", userSchema);
