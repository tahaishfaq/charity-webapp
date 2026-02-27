import { NextResponse } from "next/server";
import { getToken } from "next-auth/jwt";
import { connectDB } from "@/lib/db";
import { Campaign } from "@/models/Campaign";
import { Donation } from "@/models/Donation";
import { User } from "@/models/User";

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

    const [thisMonthRes, lastMonthDonations, topDonorRes, successRateRes, pendingUsersRes] = await Promise.all([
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
      Campaign.aggregate([
        { $group: { _id: "$isActive", count: { $sum: 1 } } }
      ])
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
        const user = await User.findById(id).select("name").lean();
        if (user) name = user.name;
      }
      topDonor = {
        id,
        name,
        total: topDonorRes[0].total
      };
    }

    const successRate = successRateRes[0] ? (successRateRes[0].completed / successRateRes[0].total) * 100 : 100;

    // Weekly Donation Volume (last 7 days)
    const sevenDaysAgo = new Date(now);
    sevenDaysAgo.setDate(sevenDaysAgo.getDate() - 7);
    const weeklyDonations = await Donation.aggregate([
      { $match: { status: "completed", createdAt: { $gte: sevenDaysAgo } } },
      {
        $group: {
          _id: { $dateToString: { format: "%Y-%m-%d", date: "$createdAt" } },
          total: { $sum: "$amount" }
        }
      },
      { $sort: { _id: 1 } }
    ]);

    // Fill in missing days for weeklyVolume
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

    // Popular Campaigns (top 3 by total amount)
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
        raised: pc.total,
        goal: camp?.goal || 0,
        count: pc.count,
        progress: camp?.goal ? Math.round((pc.total / camp.goal) * 100) : 100
      };
    }));

    // Recent Activity (combine last 5 donations and last 5 new users)
    const [recentDonations, recentUsers] = await Promise.all([
      Donation.find().sort({ createdAt: -1 }).limit(5).populate("userId", "name").lean(),
      User.find().sort({ createdAt: -1 }).limit(5).select("name email createdAt role").lean()
    ]);

    const recentActivity = [
      ...recentDonations.map(d => ({
        type: "donation",
        title: `Donation from ${d.userId?.name || d.donorName || "Anonymous"}`,
        subtitle: d.campaignId ? "Campaign Donation" : "General Fund",
        status: d.status.toUpperCase(),
        amount: d.currency === "USD" ? `$${d.amount}` : `PKR ${Number(d.amount).toLocaleString()}`,
        statusColor: d.status === "completed" ? "bg-[#ECFDF3] text-[#12B76A]" : "bg-[#F2F4F7] text-[#475467]",
        time: d.createdAt,
        id: String(d._id)
      })),
      ...recentUsers.map(u => ({
        type: "volunteer",
        title: "New Volunteer Registered",
        subtitle: `${u.name || u.email} joined`,
        status: u.role === "admin" ? "ACTIVE" : "PENDING",
        statusColor: u.role === "admin" ? "bg-[#ECFDF3] text-[#12B76A]" : "bg-[#EFF8FF] text-[#0086C9]",
        amount: "--",
        time: u.createdAt,
        id: String(u._id)
      }))
    ].sort((a, b) => new Date(b.time) - new Date(a.time)).slice(0, 8);

    // Unified Dashboard Analytics Response
    return NextResponse.json({
      totalRaised,
      percentChangeFromLastMonth: Math.round(percentChange * 10) / 10,
      activeCampaigns: activeCount,
      plannedCampaigns: plannedCount,
      completedCampaigns: completedCount,
      endingThisWeek,
      activeDonors,
      newDonorsToday,
      topDonor,
      successRate: Math.round(successRate * 10) / 10,
      projectCoverage: campaigns.length > 0 ? Math.round((activeCount / campaigns.length) * 100) + "%" : "0%",
      weeklyVolume,
      popularCampaigns,
      recentActivity,
    });
  } catch (e) {
    console.error("Admin dashboard analytics error:", e);
    return NextResponse.json({ error: "Failed to load dashboard analytics" }, { status: 500 });
  }
}
