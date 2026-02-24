import { NextResponse } from "next/server";
import { getToken } from "next-auth/jwt";
import { connectDB } from "@/lib/db";
import { Campaign } from "@/models/Campaign";

export async function DELETE(request, { params }) {
    try {
        const token = await getToken({ req: request, secret: process.env.NEXTAUTH_SECRET });
        if (!token || token.role !== "admin") {
            return NextResponse.json({ error: "Forbidden" }, { status: 403 });
        }

        const { id } = await params;
        if (!id) {
            return NextResponse.json({ error: "Campaign ID is required" }, { status: 400 });
        }

        await connectDB();

        const campaign = await Campaign.findByIdAndDelete(id);

        if (!campaign) {
            return NextResponse.json({ error: "Campaign not found" }, { status: 404 });
        }

        return NextResponse.json({ message: "Campaign deleted successfully" });
    } catch (e) {
        console.error("Admin campaign DELETE error:", e);
        return NextResponse.json({ error: "Failed to delete campaign" }, { status: 500 });
    }
}
