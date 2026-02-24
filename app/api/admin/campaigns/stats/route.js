import { NextResponse } from "next/server";
import { getToken } from "next-auth/jwt";
import { connectDB } from "@/lib/db";
import { Campaign } from "@/models/Campaign";
import { Donation } from "@/models/Donation";

export async function GET(request) {
    try {
        const token = await getToken({ req: request, secret: process.env.NEXTAUTH_SECRET });
        if (!token || token.role !== "admin") {
            return NextResponse.json({ error: "Forbidden" }, { status: 403 });
        }

        await connectDB();
        const now = new Date();
        const thisMonthStart = new Date(now.getFullYear(), now.getMonth(), 1);
        const endOfWeek = new Date(now.getTime() + 7 * 24 * 60 * 60 * 1000);

        const [campaigns, totalRaisedRes, donorsRes, newDonorsTodayRes, endThisWeekCount] = await Promise.all([
            Campaign.find().select("isActive startDate endDate").lean(),
            Donation.aggregate([
                { $match: { status: "completed" } },
                { $group: { _id: null, total: { $sum: "$amount" } } }
            ]),
            Donation.aggregate([
                { $match: { status: "completed" } },
                { $group: { _id: { $cond: [{ $ne: ["$userId", null] }, "$userId", "$donorEmail"] } } },
                { $count: "count" }
            ]),
            Donation.aggregate([
                { $match: { status: "completed", createdAt: { $gte: new Date(now.setHours(0, 0, 0, 0)) } } },
                { $group: { _id: { $cond: [{ $ne: ["$userId", null] }, "$userId", "$donorEmail"] } } },
                { $count: "count" }
            ]),
            Campaign.countDocuments({ isActive: true, endDate: { $lte: endOfWeek, $gte: new Date() } })
        ]);

        let active = 0, planned = 0, completed = 0;
        campaigns.forEach(c => {
            const start = c.startDate ? new Date(c.startDate) : null;
            const end = c.endDate ? new Date(c.endDate) : null;
            if (!c.isActive || (end && end < new Date())) completed++;
            else if (start && start > new Date()) planned++;
            else active++;
        });

        return NextResponse.json({
            totalRaised: totalRaisedRes[0]?.total ?? 0,
            activeCampaigns: active,
            plannedCampaigns: planned,
            completedCampaigns: completed,
            activeDonors: donorsRes[0]?.count ?? 0,
            newDonorsToday: newDonorsTodayRes[0]?.count ?? 0,
            endingThisWeek: endThisWeekCount,
        });
    } catch (e) {
        console.error("Campaign stats error:", e);
        return NextResponse.json({ error: "Failed to load campaign stats" }, { status: 500 });
    }
}
