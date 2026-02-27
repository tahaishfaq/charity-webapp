import { NextResponse } from "next/server";
import { getToken } from "next-auth/jwt";
import { connectDB } from "@/lib/db";
import { Donation } from "@/models/Donation";
import { Campaign } from "@/models/Campaign";

export async function GET(request) {
    try {
        const token = await getToken({ req: request, secret: process.env.NEXTAUTH_SECRET });
        if (!token || token.role !== "admin") {
            return NextResponse.json({ error: "Forbidden" }, { status: 403 });
        }

        await connectDB();

        const donations = await Donation.find()
            .sort({ createdAt: -1 })
            .limit(15)
            .populate("userId", "name email")
            .lean();

        const campaignIds = [...new Set(donations.map((d) => d.campaignId).filter(Boolean))];
        const campaigns = await Campaign.find({ _id: { $in: campaignIds } }).select("title").lean();
        const campaignMap = Object.fromEntries(campaigns.map((c) => [String(c._id), c.title]));

        const recent = donations.map((d) => {
            const donorLabel = d.userId?.name || d.donorName || "Anonymous";
            const subtitle = d.campaignId ? (campaignMap[String(d.campaignId)] || "Campaign") : "General Fund";
            const statusColor = d.status === "completed" ? "bg-[#ECFDF3] text-[#12B76A]" : d.status === "pending" ? "bg-[#FFF9F2] text-[#F79009]" : "bg-[#F2F4F7] text-[#475467]";
            return {
                id: String(d._id),
                type: "donation",
                title: `Donation from ${donorLabel}`,
                subtitle,
                status: d.status.toUpperCase(),
                statusColor,
                amount: d.currency === "USD" ? `$${Number(d.amount).toLocaleString()}` : `PKR ${Number(d.amount).toLocaleString()}`,
                time: d.createdAt?.toISOString?.() ?? d.createdAt,
            };
        });

        return NextResponse.json({ recent });
    } catch (e) {
        console.error("Recent donations error:", e);
        return NextResponse.json({ error: "Failed to load recent donations" }, { status: 500 });
    }
}
