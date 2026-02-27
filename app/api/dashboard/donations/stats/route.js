import { NextResponse } from "next/server";
import { getToken } from "next-auth/jwt";
import { connectDB } from "@/lib/db";
import { Donation } from "@/models/Donation";
import mongoose from "mongoose";

export async function GET(request) {
  try {
    const token = await getToken({ req: request, secret: process.env.NEXTAUTH_SECRET });
    if (!token?.sub) {
      return NextResponse.json({ error: "Unauthorized" }, { status: 401 });
    }

    await connectDB();
    const userId = new mongoose.Types.ObjectId(token.sub);
    const now = new Date();
    const thisYearStart = new Date(now.getFullYear(), 0, 1);

    const matchUser = { userId, status: "completed" };

    const [totalRes, yearRes, lastDonationRes, monthlyAgg] = await Promise.all([
      Donation.aggregate([
        { $match: matchUser },
        { $group: { _id: null, total: { $sum: "$amount" }, count: { $sum: 1 } } },
      ]),
      Donation.aggregate([
        { $match: { ...matchUser, createdAt: { $gte: thisYearStart } } },
        { $group: { _id: null, total: { $sum: "$amount" }, count: { $sum: 1 } } },
      ]),
      Donation.findOne(matchUser).sort({ createdAt: -1 }).select("amount createdAt").lean(),
      Donation.aggregate([
        {
          $match: {
            userId,
            status: "completed",
            createdAt: { $gte: new Date(now.getFullYear(), now.getMonth() - 11, 1) },
          },
        },
        {
          $group: {
            _id: { $dateToString: { format: "%Y-%m", date: "$createdAt" } },
            total: { $sum: "$amount" },
          },
        },
        { $sort: { _id: 1 } },
      ]),
    ]);

    const totalAmount = totalRes[0]?.total ?? 0;
    const totalCount = totalRes[0]?.count ?? 0;
    const yearAmount = yearRes[0]?.total ?? 0;
    const yearCount = yearRes[0]?.count ?? 0;
    const lastDonation = lastDonationRes
      ? { date: lastDonationRes.createdAt, amount: lastDonationRes.amount }
      : null;

    const monthLabels = ["Jan", "Feb", "Mar", "Apr", "May", "Jun", "Jul", "Aug", "Sep", "Oct", "Nov", "Dec"];
    const monthlyVolume = [];
    for (let i = 11; i >= 0; i--) {
      const d = new Date(now.getFullYear(), now.getMonth() - i, 1);
      const key = `${d.getFullYear()}-${String(d.getMonth() + 1).padStart(2, "0")}`;
      const found = monthlyAgg.find((m) => m._id === key);
      monthlyVolume.push({
        month: monthLabels[d.getMonth()],
        total: found ? found.total : 0,
        year: d.getFullYear(),
      });
    }

    return NextResponse.json({
      totalAmount,
      totalCount,
      yearAmount,
      yearCount,
      lastDonation,
      monthlyVolume,
    });
  } catch (e) {
    console.error("Dashboard donation stats error:", e);
    return NextResponse.json({ error: "Failed to load stats" }, { status: 500 });
  }
}
