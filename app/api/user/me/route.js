import { NextResponse } from "next/server";
import { getApiSession } from "@/lib/proxy";
import { connectDB } from "@/lib/db";
import { User } from "@/models/User";

export async function GET(req) {
  try {
    const session = await getApiSession(req);
    if (!session) {
      return NextResponse.json({ error: "Unauthorized" }, { status: 401 });
    }
    await connectDB();
    const user = await User.findById(session.id).select("name email image address phone role").lean();
    if (!user) return NextResponse.json({ error: "User not found" }, { status: 404 });
    return NextResponse.json({
      id: user._id.toString(),
      name: user.name,
      email: user.email,
      image: user.image,
      address: user.address,
      phone: user.phone,
      role: user.role,
    });
  } catch (e) {
    return NextResponse.json({ error: "Unauthorized" }, { status: 401 });
  }
}
