"use server";

import { getServerSession } from "@/lib/auth";
import { connectDB } from "@/lib/db";
import { User } from "@/models/User";
import { sendVerificationOtpEmail } from "@/lib/email/otpEmail";
import bcrypt from "bcryptjs";
import { revalidatePath } from "next/cache";

const EMAIL_REGEX = /^[^\s@]+@[^\s@]+\.[^\s@]+$/;

function isValidEmail(email) {
  if (!email || typeof email !== "string") return false;
  const trimmed = email.trim().toLowerCase();
  return EMAIL_REGEX.test(trimmed);
}

export async function updateProfile(formData) {
  const session = await getServerSession();
  if (!session?.user?.id) return { error: "Unauthorized" };

  const name = formData.get("name")?.toString()?.trim() ?? "";
  const email = formData.get("email")?.toString()?.trim()?.toLowerCase() ?? "";
  const image = formData.get("image")?.toString()?.trim() || null;
  const address = formData.get("address")?.toString()?.trim() || null;
  const phone = formData.get("phone")?.toString()?.trim() || null;
  if (!email) return { error: "Email is required." };

  try {
    await connectDB();
    const existing = await User.findById(session.user.id);
    if (!existing) return { error: "User not found." };

    const emailInUse = await User.findOne({ email, _id: { $ne: session.user.id } });
    if (emailInUse) return { error: "This email is already in use." };

    existing.name = name || existing.name;
    existing.email = email;
    if (image !== undefined) existing.image = image;
    if (address !== undefined) existing.address = address;
    if (phone !== undefined) existing.phone = phone;
    await existing.save();
    revalidatePath("/dashboard");
    revalidatePath("/dashboard/settings");
    return {
      success: true,
      user: {
        id: String(existing._id),
        name: existing.name,
        email: existing.email,
        image: existing.image,
        role: existing.role,
      },
    };
  } catch (e) {
    console.error(e);
    return { error: "Failed to update profile." };
  }
}

export async function updatePassword(formData) {
  const session = await getServerSession();
  if (!session?.user?.id) return { error: "Unauthorized" };

  const currentPassword = formData.get("currentPassword")?.toString() ?? "";
  const newPassword = formData.get("newPassword")?.toString() ?? "";
  const confirmPassword = formData.get("confirmPassword")?.toString() ?? "";

  if (!currentPassword || !newPassword || !confirmPassword)
    return { error: "All password fields are required." };
  if (newPassword !== confirmPassword) return { error: "New passwords do not match." };
  if (newPassword.length < 6) return { error: "New password must be at least 6 characters." };

  try {
    await connectDB();
    const user = await User.findById(session.user.id);
    if (!user?.passwordHash) return { error: "User not found." };

    const ok = await bcrypt.compare(currentPassword, user.passwordHash);
    if (!ok) return { error: "Current password is incorrect." };

    user.passwordHash = await bcrypt.hash(newPassword, 10);
    await user.save();
    revalidatePath("/dashboard/settings");
    return { success: true };
  } catch (e) {
    console.error(e);
    return { error: "Failed to update password." };
  }
}

const OTP_EXPIRY_MS = 10 * 60 * 1000; // 10 minutes

function generateOtp() {
  return String(Math.floor(100000 + Math.random() * 900000));
}

export async function sendEmailVerificationOtp() {
  const session = await getServerSession();
  if (!session?.user?.id) return { error: "Unauthorized" };

  const email = session.user.email;
  if (!isValidEmail(email)) return { error: "Please use a valid email address." };

  try {
    await connectDB();
    const user = await User.findById(session.user.id);
    if (!user) return { error: "User not found." };
    if (user.email.toLowerCase() !== email.toLowerCase()) return { error: "Email does not match your account." };

    const otp = generateOtp();
    user.emailVerificationOtp = otp;
    user.emailVerificationOtpExpiresAt = new Date(Date.now() + OTP_EXPIRY_MS);
    await user.save();

    const sendResult = await sendVerificationOtpEmail(email, otp);
    if (sendResult.error) return { error: sendResult.error };

    revalidatePath("/dashboard/settings");
    return { success: true };
  } catch (e) {
    console.error(e);
    return { error: "Failed to send verification code. Please try again." };
  }
}

export async function verifyEmailOtp(formData) {
  const session = await getServerSession();
  if (!session?.user?.id) return { error: "Unauthorized" };

  const otp = formData.get("otp")?.toString()?.trim() ?? "";
  if (!/^\d{6}$/.test(otp)) return { error: "Please enter the 6-digit code." };

  try {
    await connectDB();
    const user = await User.findById(session.user.id);
    if (!user) return { error: "User not found." };
    if (!user.emailVerificationOtp || !user.emailVerificationOtpExpiresAt) return { error: "No verification code was sent or it has expired. Please request a new code." };
    if (new Date() > user.emailVerificationOtpExpiresAt) return { error: "Verification code has expired. Please request a new code." };
    if (user.emailVerificationOtp !== otp) return { error: "Invalid code. Please try again." };

    user.emailVerified = new Date();
    user.emailVerificationOtp = null;
    user.emailVerificationOtpExpiresAt = null;
    await user.save();

    revalidatePath("/dashboard/settings");
    return { success: true };
  } catch (e) {
    console.error(e);
    return { error: "Verification failed. Please try again." };
  }
}
