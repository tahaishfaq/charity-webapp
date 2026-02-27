import { NextResponse } from "next/server";
import { getToken } from "next-auth/jwt";
import { connectDB } from "@/lib/db";
import { Donation } from "@/models/Donation";
import { Campaign } from "@/models/Campaign";
import mongoose from "mongoose";

export async function GET(request) {
    try {
        const token = await getToken({ req: request, secret: process.env.NEXTAUTH_SECRET });
        if (!token || token.role !== "admin") {
            return NextResponse.json({ error: "Forbidden" }, { status: 403 });
        }

        await connectDB();
        const now = new Date();
        const thisMonthStart = new Date(now.getFullYear(), now.getMonth(), 1);
        const lastMonthStart = new Date(now.getFullYear(), now.getMonth() - 1, 1);
        const lastMonthEnd = new Date(now.getFullYear(), now.getMonth(), 0);

        const [thisMonthRes, lastMonthDonations, topDonorRes, successRateRes, activeCampaignsCount, endingThisWeek] = await Promise.all([
            Donation.aggregate([
                { $match: { status: "completed", createdAt: { $gte: thisMonthStart } } },
                { $group: { _id: null, total: { $sum: "$amount" } } },
            ]),
            Donation.aggregate([
                { $match: { status: "completed", createdAt: { $gte: lastMonthStart, $lte: lastMonthEnd } } },
                { $group: { _id: null, total: { $sum: "$amount" } } },
            ]),
            Donation.aggregate([
                { $match: { status: "completed", createdAt: { $gte: thisMonthStart } } },
                { $group: { _id: { $cond: [{ $ne: ["$userId", null] }, "$userId", "$donorEmail"] }, total: { $sum: "$amount" } } },
                { $sort: { total: -1 } },
                { $limit: 1 }
            ]),
            Donation.aggregate([
                { $group: { _id: null, completed: { $sum: { $cond: [{ $eq: ["$status", "completed"] }, 1, 0] } }, total: { $count: {} } } }
            ]),
            Campaign.countDocuments({ isActive: true }),
            Campaign.countDocuments({
                isActive: true,
                endDate: { $lte: new Date(now.getTime() + 7 * 24 * 60 * 60 * 1000), $gte: now }
            })
        ]);

        const thisMonthTotal = thisMonthRes[0]?.total ?? 0;
        const lastMonthTotal = lastMonthDonations[0]?.total ?? 0;
        const percentChange = lastMonthTotal > 0 ? ((thisMonthTotal - lastMonthTotal) / lastMonthTotal) * 100 : (thisMonthTotal > 0 ? 100 : 0);

        let topDonor = null;
        if (topDonorRes[0]) {
            const id = String(topDonorRes[0]._id);
            let name = "Anonymous";
            if (id.includes("@")) {
                name = id.split("@")[0];
            } else {
                const user = await mongoose.model("User").findById(id).select("name").lean();
                if (user) name = user.name;
            }
            topDonor = { id, name, total: topDonorRes[0].total };
        }

        const sevenDaysAgo = new Date(now);
        sevenDaysAgo.setDate(sevenDaysAgo.getDate() - 7);
        const weeklyDonations = await Donation.aggregate([
            { $match: { status: "completed", createdAt: { $gte: sevenDaysAgo } } },
            { $group: { _id: { $dateToString: { format: "%Y-%m-%d", date: "$createdAt" } }, total: { $sum: "$amount" } } },
            { $sort: { _id: 1 } }
        ]);

        const weeklyVolume = [];
        for (let i = 6; i >= 0; i--) {
            const d = new Date(now);
            d.setDate(d.getDate() - i);
            const dayStr = d.toISOString().split("T")[0];
            const found = weeklyDonations.find(wd => wd._id === dayStr);
            weeklyVolume.push({
                day: d.toLocaleDateString("en-US", { weekday: "short" }),
                total: found ? found.total : 0
            });
        }

        const popularCampaignsRes = await Donation.aggregate([
            { $match: { status: "completed", campaignId: { $ne: null } } },
            { $group: { _id: "$campaignId", total: { $sum: "$amount" }, count: { $sum: 1 } } },
            { $sort: { total: -1 } },
            { $limit: 3 }
        ]);

        const popularCampaigns = await Promise.all(popularCampaignsRes.map(async (pc) => {
            const camp = await Campaign.findById(pc._id).select("title goal").lean();
            return {
                id: pc._id,
                name: camp?.title || pc._id,
                progress: camp?.goal ? Math.round((pc.total / camp.goal) * 100) : 100
            };
        }));

        // Last 12 months donation totals for dashboard chart
        const twelveMonthsAgo = new Date(now.getFullYear(), now.getMonth() - 11, 1);
        const monthlyDonations = await Donation.aggregate([
            { $match: { status: "completed", createdAt: { $gte: twelveMonthsAgo } } },
            { $group: { _id: { $dateToString: { format: "%Y-%m", date: "$createdAt" } }, total: { $sum: "$amount" } } },
            { $sort: { _id: 1 } }
        ]);
        const monthLabels = ["Jan", "Feb", "Mar", "Apr", "May", "Jun", "Jul", "Aug", "Sep", "Oct", "Nov", "Dec"];
        const monthlyVolume = [];
        for (let i = 11; i >= 0; i--) {
            const d = new Date(now.getFullYear(), now.getMonth() - i, 1);
            const key = `${d.getFullYear()}-${String(d.getMonth() + 1).padStart(2, "0")}`;
            const found = monthlyDonations.find((m) => m._id === key);
            monthlyVolume.push({
                month: monthLabels[d.getMonth()],
                total: found ? found.total : 0,
                year: d.getFullYear()
            });
        }

        return NextResponse.json({
            totalRaised: thisMonthTotal,
            percentChangeFromLastMonth: Math.round(percentChange * 10) / 10,
            activeCampaigns: activeCampaignsCount,
            endingThisWeek,
            topDonor,
            successRate: successRateRes[0] ? Math.round((successRateRes[0].completed / successRateRes[0].total) * 100 * 10) / 10 : 100,
            weeklyVolume,
            monthlyVolume,
            popularCampaigns
        });
    } catch (e) {
        console.error("Donation stats error:", e);
        return NextResponse.json({ error: "Failed to load donation stats" }, { status: 500 });
    }
}
