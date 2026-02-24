import { NextResponse } from "next/server";
import { getToken } from "next-auth/jwt";
import { connectDB } from "@/lib/db";
import { User } from "@/models/User";

export async function PATCH(request, { params }) {
  try {
    const { id } = await params;
    const token = await getToken({ req: request, secret: process.env.NEXTAUTH_SECRET });
    if (!token || token.role !== "admin") {
      return NextResponse.json({ error: "Forbidden" }, { status: 403 });
    }

    const body = await request.json();
    const { name, email, role } = body;

    const updateData = {};
    if (name) updateData.name = name;
    if (email) updateData.email = email;
    if (role && ["donor", "admin"].includes(role)) updateData.role = role;

    await connectDB();
    const user = await User.findByIdAndUpdate(id, updateData, { new: true }).select("name email role createdAt");
    if (!user) return NextResponse.json({ error: "User not found" }, { status: 404 });

    return NextResponse.json({ success: true, user });
  } catch (e) {
    console.error("Admin user PATCH error:", e);
    return NextResponse.json({ error: "Failed to update user" }, { status: 500 });
  }
}
