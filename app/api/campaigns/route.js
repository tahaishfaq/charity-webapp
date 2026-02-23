import { NextResponse } from "next/server";
import { getToken } from "next-auth/jwt";
import { connectDB } from "@/lib/db";
import { Campaign } from "@/models/Campaign";

export async function GET() {
  try {
    await connectDB();
    const now = new Date();
    const campaigns = await Campaign.find({ isActive: true }).sort({ createdAt: -1 }).lean();
    const visible = campaigns.filter((c) => {
      const start = c.startDate ? new Date(c.startDate) : null;
      const end = c.endDate ? new Date(c.endDate) : null;
      if (start && start > now) return false;
      if (end && end < now) return false;
      return true;
    });
    return NextResponse.json(visible);
  } catch (e) {
    console.error("Campaigns GET error:", e);
    return NextResponse.json({ error: "Failed to fetch campaigns" }, { status: 500 });
  }
}

export async function POST(request) {
  try {
    const token = await getToken({ req: request, secret: process.env.NEXTAUTH_SECRET });
    if (!token || token.role !== "admin") {
      return NextResponse.json({ error: "Forbidden" }, { status: 403 });
    }

    const body = await request.json();
    const { title, description, longDescription, category, goal, image, alt, featured, startDate, endDate } = body;

    if (!title || !description || !category || !goal) {
      return NextResponse.json({ error: "Missing required fields" }, { status: 400 });
    }

    await connectDB();
    const campaign = await Campaign.create({
      title, description, longDescription, category,
      goal: Number(goal), image, alt,
      featured: !!featured,
      startDate: startDate ? new Date(startDate) : null,
      endDate: endDate ? new Date(endDate) : null,
    });

    return NextResponse.json({ success: true, campaign }, { status: 201 });
  } catch (e) {
    console.error("Campaigns POST error:", e);
    return NextResponse.json({ error: "Failed to create campaign" }, { status: 500 });
  }
}
