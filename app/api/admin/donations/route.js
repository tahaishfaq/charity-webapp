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

        const [donations, campaigns] = await Promise.all([
            Donation.find().sort({ createdAt: -1 }).limit(200).populate("userId", "name email image").lean(),
            Campaign.find().select("title").lean(),
        ]);

        const campaignMap = Object.fromEntries(campaigns.map(c => [String(c._id), c.title]));

        const serialized = donations.map((d) => ({
            ...d,
            _id: String(d._id),
            userId: d.userId ? { name: d.userId.name, email: d.userId.email, image: d.userId.image } : null,
            campaignName: campaignMap[d.campaignId] || d.campaignId || "General Fund",
            createdAt: d.createdAt?.toISOString?.() ?? d.createdAt,
            updatedAt: d.updatedAt?.toISOString?.() ?? d.updatedAt,
        }));

        return NextResponse.json({ donations: serialized });
    } catch (e) {
        console.error("Fetch donations error:", e);
        return NextResponse.json({ error: "Failed to fetch donations" }, { status: 500 });
    }
}
