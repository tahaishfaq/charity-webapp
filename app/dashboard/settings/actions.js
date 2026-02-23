"use server";

import { getServerSession } from "@/lib/auth";
import { connectDB } from "@/lib/db";
import { User } from "@/models/User";
import bcrypt from "bcryptjs";
import { revalidatePath } from "next/cache";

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
    return { success: true };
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
