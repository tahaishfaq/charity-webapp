import { NextResponse } from "next/server";
import { getToken } from "next-auth/jwt";
import { connectDB } from "@/lib/db";
import { Campaign } from "@/models/Campaign";

export async function GET(request, { params }) {
  try {
    const { id } = await params;
    await connectDB();
    const campaign = await Campaign.findById(id).lean();
    if (!campaign) return NextResponse.json({ error: "Not found" }, { status: 404 });
    return NextResponse.json(campaign);
  } catch (e) {
    console.error("Campaign GET error:", e);
    return NextResponse.json({ error: "Failed to fetch campaign" }, { status: 500 });
  }
}

export async function PATCH(request, { params }) {
  try {
    const { id } = await params;
    const token = await getToken({ req: request, secret: process.env.NEXTAUTH_SECRET });
    if (!token || token.role !== "admin") {
      return NextResponse.json({ error: "Forbidden" }, { status: 403 });
    }

    const body = await request.json();
    const allowedFields = ["title", "description", "longDescription", "category", "goal", "image", "alt", "isActive", "featured", "startDate", "endDate"];
    const update = {};
    for (const field of allowedFields) {
      if (body[field] !== undefined) {
        if (field === "goal") update[field] = Number(body[field]);
        else if (field === "startDate" || field === "endDate") update[field] = body[field] ? new Date(body[field]) : null;
        else update[field] = body[field];
      }
    }

    await connectDB();
    const campaign = await Campaign.findByIdAndUpdate(id, update, { new: true });
    if (!campaign) return NextResponse.json({ error: "Not found" }, { status: 404 });

    return NextResponse.json({ success: true, campaign });
  } catch (e) {
    console.error("Campaign PATCH error:", e);
    return NextResponse.json({ error: "Failed to update campaign" }, { status: 500 });
  }
}

export async function DELETE(request, { params }) {
  try {
    const { id } = await params;
    const token = await getToken({ req: request, secret: process.env.NEXTAUTH_SECRET });
    if (!token || token.role !== "admin") {
      return NextResponse.json({ error: "Forbidden" }, { status: 403 });
    }

    await connectDB();
    const campaign = await Campaign.findByIdAndUpdate(id, { isActive: false }, { new: true });
    if (!campaign) return NextResponse.json({ error: "Not found" }, { status: 404 });

    return NextResponse.json({ success: true });
  } catch (e) {
    console.error("Campaign DELETE error:", e);
    return NextResponse.json({ error: "Failed to deactivate campaign" }, { status: 500 });
  }
}
