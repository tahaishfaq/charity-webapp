import { NextResponse } from "next/server";
import { getToken } from "next-auth/jwt";
import { connectDB } from "@/lib/db";
import { Donation } from "@/models/Donation";

export async function PATCH(request, { params }) {
  try {
    const { id } = await params;
    const token = await getToken({ req: request, secret: process.env.NEXTAUTH_SECRET });
    if (!token || token.role !== "admin") {
      return NextResponse.json({ error: "Forbidden" }, { status: 403 });
    }

    const body = await request.json();
    const { status, adminNote } = body;
    const allowed = ["pending", "completed", "failed", "cancelled"];
    if (status && !allowed.includes(status)) {
      return NextResponse.json({ error: "Invalid status" }, { status: 400 });
    }

    await connectDB();
    const update = {};
    if (status) update.status = status;
    if (adminNote !== undefined) update.adminNote = adminNote;

    const donation = await Donation.findByIdAndUpdate(id, update, { new: true });
    if (!donation) return NextResponse.json({ error: "Not found" }, { status: 404 });

    return NextResponse.json({ success: true, donation });
  } catch (e) {
    console.error("Donation PATCH error:", e);
    return NextResponse.json({ error: "Failed to update donation" }, { status: 500 });
  }
}
