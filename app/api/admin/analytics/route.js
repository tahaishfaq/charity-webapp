import { NextResponse } from "next/server";
import { getToken } from "next-auth/jwt";
import { connectDB } from "@/lib/db";
import { Campaign } from "@/models/Campaign";
import { Donation } from "@/models/Donation";

function getCampaignStatus(c) {
  const now = new Date();
  const start = c.startDate ? new Date(c.startDate) : null;
  const end = c.endDate ? new Date(c.endDate) : null;
  if (!c.isActive) return "completed";
  if (start && start > now) return "planned";
  if (end && end < now) return "completed";
  return "active";
}

export async function GET(request) {
  try {
    const token = await getToken({ req: request, secret: process.env.NEXTAUTH_SECRET });
    if (!token || token.role !== "admin") {
      return NextResponse.json({ error: "Forbidden" }, { status: 403 });
    }

    await connectDB();

    const now = new Date();
    const startOfToday = new Date(now.getFullYear(), now.getMonth(), now.getDate());
    const endOfToday = new Date(startOfToday);
    endOfToday.setDate(endOfToday.getDate() + 1);
    const endOfWeek = new Date(now);
    endOfWeek.setDate(endOfWeek.getDate() + 7);

    const [campaigns, totalRaisedResult, donorsTodayResult, donorsTotalResult] = await Promise.all([
      Campaign.find().lean(),
      Donation.aggregate([{ $match: { status: "completed" } }, { $group: { _id: null, total: { $sum: "$amount" } } }]),
      Donation.aggregate([
        { $match: { status: "completed", createdAt: { $gte: startOfToday, $lt: endOfToday } } },
        { $group: { _id: { $cond: [{ $ne: ["$userId", null] }, "$userId", "$donorEmail"] } } },
        { $match: { _id: { $ne: null, $ne: "" } } },
        { $count: "count" },
      ]),
      Donation.aggregate([
        { $match: { status: "completed" } },
        { $group: { _id: { $cond: [{ $ne: ["$userId", null] }, "$userId", "$donorEmail"] } } },
        { $match: { _id: { $ne: null, $ne: "" } } },
        { $count: "count" },
      ]),
    ]);

    let activeCount = 0;
    let plannedCount = 0;
    let completedCount = 0;
    let endingThisWeek = 0;

    for (const c of campaigns) {
      const status = getCampaignStatus(c);
      if (status === "active") {
        activeCount++;
        const end = c.endDate ? new Date(c.endDate) : null;
        if (end && end <= endOfWeek && end >= now) endingThisWeek++;
      } else if (status === "planned") plannedCount++;
      else completedCount++;
    }

    const totalRaised = totalRaisedResult[0]?.total ?? 0;
    const activeDonors = donorsTotalResult[0]?.count ?? 0;
    const newDonorsToday = donorsTodayResult[0]?.count ?? 0;

    const thisMonthStart = new Date(now.getFullYear(), now.getMonth(), 1);
    const lastMonthStart = new Date(now.getFullYear(), now.getMonth() - 1, 1);
    const lastMonthEnd = new Date(now.getFullYear(), now.getMonth(), 0);
    const [thisMonthRes, lastMonthDonations] = await Promise.all([
      Donation.aggregate([
        { $match: { status: "completed", createdAt: { $gte: thisMonthStart } } },
        { $group: { _id: null, total: { $sum: "$amount" } } },
      ]),
      Donation.aggregate([
        { $match: { status: "completed", createdAt: { $gte: lastMonthStart, $lte: lastMonthEnd } } },
        { $group: { _id: null, total: { $sum: "$amount" } } },
      ]),
    ]);
    const thisMonthTotal = thisMonthRes[0]?.total ?? 0;
    const lastMonthTotal = lastMonthDonations[0]?.total ?? 0;
    const percentChange = lastMonthTotal > 0 ? ((thisMonthTotal - lastMonthTotal) / lastMonthTotal) * 100 : (thisMonthTotal > 0 ? 100 : 0);

    return NextResponse.json({
      totalRaised,
      percentChangeFromLastMonth: Math.round(percentChange * 10) / 10,
      activeCampaigns: activeCount,
      plannedCampaigns: plannedCount,
      completedCampaigns: completedCount,
      endingThisWeek,
      activeDonors,
      newDonorsToday,
    });
  } catch (e) {
    console.error("Admin analytics error:", e);
    return NextResponse.json({ error: "Failed to load analytics" }, { status: 500 });
  }
}
