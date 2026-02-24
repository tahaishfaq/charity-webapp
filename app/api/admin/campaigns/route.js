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

    const { searchParams } = new URL(request.url);
    const search = searchParams.get("search")?.trim() || "";
    const tab = searchParams.get("tab") || "active";
    const sort = searchParams.get("sort") || "newest";

    await connectDB();

    const query = {};
    if (search) {
      query.$or = [
        { title: { $regex: search, $options: "i" } },
        { description: { $regex: search, $options: "i" } },
        { category: { $regex: search, $options: "i" } },
      ];
    }

    const sortQuery = {};
    if (sort === "newest") sortQuery.createdAt = -1;
    if (sort === "oldest") sortQuery.createdAt = 1;
    if (sort === "goal_high") sortQuery.goal = -1;
    if (sort === "goal_low") sortQuery.goal = 1;

    const campaigns = await Campaign.find(query).sort(sortQuery).limit(500).lean();
    const now = new Date();

    const filtered = campaigns.filter((c) => {
      const status = getCampaignStatus(c);
      return status === tab;
    });

    const campaignIds = filtered.map((c) => String(c._id));
    const raisedAgg = await Donation.aggregate([
      { $match: { campaignId: { $in: campaignIds }, status: "completed" } },
      { $group: { _id: "$campaignId", total: { $sum: "$amount" } } },
    ]);
    const raisedByCampaign = Object.fromEntries(raisedAgg.map((r) => [String(r._id), r.total]));

    const list = filtered.map((c) => {
      const id = String(c._id);
      const raisedFromDonations = raisedByCampaign[id] ?? 0;
      const raised = (c.raised ?? 0) + raisedFromDonations;
      const goal = c.goal ?? 1;
      const percent = Math.min(100, Math.round((raised / goal) * 100));
      const endDate = c.endDate ? new Date(c.endDate) : null;
      const daysLeft = endDate && endDate > now ? Math.ceil((endDate - now) / (1000 * 60 * 60 * 24)) : null;
      return {
        _id: id,
        title: c.title,
        description: c.description,
        category: c.category,
        goal: c.goal,
        raised,
        image: c.image,
        alt: c.alt,
        isActive: c.isActive,
        featured: c.featured,
        startDate: c.startDate,
        endDate: c.endDate,
        createdAt: c.createdAt,
        percent,
        daysLeft,
      };
    });

    if (sort === "raised_high") {
      list.sort((a, b) => b.raised - a.raised);
    } else if (sort === "raised_low") {
      list.sort((a, b) => a.raised - b.raised);
    }

    return NextResponse.json(list);
  } catch (e) {
    console.error("Admin campaigns GET error:", e);
    return NextResponse.json({ error: "Failed to fetch campaigns" }, { status: 500 });
  }
}
