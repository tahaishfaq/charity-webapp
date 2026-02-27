import { NextResponse } from "next/server";
import { getToken } from "next-auth/jwt";
import mongoose from "mongoose";
import { connectDB } from "@/lib/db";
import { Donation } from "@/models/Donation";
import { Campaign } from "@/models/Campaign";

export async function GET(request) {
  try {
    const token = await getToken({ req: request, secret: process.env.NEXTAUTH_SECRET });
    if (!token?.sub) {
      return NextResponse.json({ error: "Unauthorized" }, { status: 401 });
    }

    await connectDB();
    const userId = new mongoose.Types.ObjectId(token.sub);

    const donations = await Donation.find({ userId })
      .sort({ createdAt: -1 })
      .limit(10)
      .lean();

    const rawIds = [...new Set(donations.map((d) => d.campaignId).filter(Boolean))];
    const campaignIds = rawIds.filter((id) => mongoose.Types.ObjectId.isValid(id)).map((id) => new mongoose.Types.ObjectId(id));
    const campaigns = campaignIds.length ? await Campaign.find({ _id: { $in: campaignIds } }).select("title").lean() : [];
    const campaignMap = Object.fromEntries(campaigns.map((c) => [String(c._id), c.title]));

    const recent = donations.map((d) => {
      const subtitle = d.campaignId ? campaignMap[String(d.campaignId)] || "Campaign" : "General Fund";
      const statusColor =
        d.status === "completed"
          ? "bg-[#ECFDF3] text-[#12B76A]"
          : d.status === "pending"
            ? "bg-[#FFF9F2] text-[#F79009]"
            : "bg-[#F2F4F7] text-[#475467]";
      return {
        id: String(d._id),
        title: subtitle,
        subtitle: d.note || "Donation",
        status: d.status.toUpperCase(),
        statusColor,
        amount:
          d.currency === "USD"
            ? `$${Number(d.amount).toLocaleString()}`
            : `PKR ${Number(d.amount).toLocaleString()}`,
        time: d.createdAt?.toISOString?.() ?? d.createdAt,
      };
    });

    return NextResponse.json({ recent });
  } catch (e) {
    console.error("Dashboard recent donations error:", e);
    return NextResponse.json({ error: "Failed to load recent donations" }, { status: 500 });
  }
}
