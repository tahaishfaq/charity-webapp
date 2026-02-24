import { NextResponse } from "next/server";
import { getToken } from "next-auth/jwt";
import { connectDB } from "@/lib/db";
import { User } from "@/models/User";
import { Campaign } from "@/models/Campaign";

export async function GET(request) {
    try {
        const token = await getToken({ req: request, secret: process.env.NEXTAUTH_SECRET });
        if (!token || token.role !== "admin") {
            return NextResponse.json({ error: "Forbidden" }, { status: 403 });
        }

        await connectDB();

        const [totalUsers, pendingUsers, activeCampaigns] = await Promise.all([
            User.countDocuments(),
            User.countDocuments({ role: "donor" }),
            Campaign.countDocuments({ isActive: true }),
        ]);

        const totalCampaigns = await Campaign.countDocuments();
        const projectCoverage = totalCampaigns > 0 ? Math.round((activeCampaigns / totalCampaigns) * 100) : 0;

        return NextResponse.json({
            totalVolunteers: totalUsers,
            pendingApps: pendingUsers,
            projectCoverage: projectCoverage + "%"
        });
    } catch (e) {
        console.error("User stats error:", e);
        return NextResponse.json({ error: "Failed to load user stats" }, { status: 500 });
    }
}
