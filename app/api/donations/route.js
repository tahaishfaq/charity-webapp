import { NextResponse } from "next/server";
import { getToken } from "next-auth/jwt";
import { connectDB } from "@/lib/db";
import { Donation } from "@/models/Donation";
import { writeFile, mkdir } from "fs/promises";
import path from "path";

const PAYMENT_METHODS = ["jazzcash", "easypaisa", "bank_transfer"];

export async function GET(request) {
  try {
    const token = await getToken({ req: request, secret: process.env.NEXTAUTH_SECRET });
    const { searchParams } = new URL(request.url);
    const asAdmin = searchParams.get("admin") === "true";

    await connectDB();

    if (asAdmin && token?.role === "admin") {
      const donations = await Donation.find()
        .sort({ createdAt: -1 })
        .limit(200)
        .populate("userId", "name email")
        .lean();
      return NextResponse.json(donations);
    }

    if (!token?.id) {
      return NextResponse.json({ error: "Unauthorized" }, { status: 401 });
    }

    const donations = await Donation.find({ userId: token.id })
      .sort({ createdAt: -1 })
      .lean();
    return NextResponse.json(donations);
  } catch (e) {
    console.error("Donations GET error:", e);
    return NextResponse.json({ error: "Failed to fetch donations" }, { status: 500 });
  }
}

export async function POST(request) {
  try {
    const token = await getToken({ req: request, secret: process.env.NEXTAUTH_SECRET });
    if (token?.role === "admin") {
      return NextResponse.json({ error: "Admins cannot make donations. You can view the site but cannot donate." }, { status: 403 });
    }
    const contentType = request.headers.get("content-type") || "";

    let body;
    let screenshotPath = null;

    if (contentType.includes("multipart/form-data")) {
      const formData = await request.formData();
      const amountStr = formData.get("amount")?.toString()?.trim();
      const paymentMethod = formData.get("paymentMethod")?.toString()?.trim();
      const note = formData.get("note")?.toString()?.trim() || null;
      const campaignId = formData.get("campaignId")?.toString()?.trim() || null;
      const donorName = formData.get("donorName")?.toString()?.trim() || null;
      const donorEmail = formData.get("donorEmail")?.toString()?.trim() || null;
      const file = formData.get("screenshot");

      if (!amountStr || !paymentMethod || !PAYMENT_METHODS.includes(paymentMethod)) {
        return NextResponse.json(
          { error: "Invalid amount or payment method. Use jazzcash, easypaisa, or bank_transfer." },
          { status: 400 }
        );
      }

      const amount = parseFloat(amountStr);
      if (!Number.isFinite(amount) || amount < 1) {
        return NextResponse.json({ error: "Please enter a valid amount (minimum 1)." }, { status: 400 });
      }

      if (file && file instanceof Blob && file.size > 0) {
        const bytes = await file.arrayBuffer();
        const buffer = Buffer.from(bytes);
        const ext = path.extname(file.name) || ".jpg";
        const safeName = `donation-${Date.now()}-${Math.random().toString(36).slice(2)}${ext}`;
        const uploadDir = path.join(process.cwd(), "public", "uploads", "donations");
        await mkdir(uploadDir, { recursive: true });
        const filePath = path.join(uploadDir, safeName);
        await writeFile(filePath, buffer);
        screenshotPath = `/uploads/donations/${safeName}`;
      }

      body = {
        amount,
        paymentMethod,
        note,
        campaignId,
        donorName: donorName || token?.name || null,
        donorEmail: donorEmail || token?.email || null,
        userId: token?.id || null,
        screenshot: screenshotPath,
        status: "pending",
        currency: "PKR",
      };
    } else {
      body = await request.json();
      if (!body.amount || !PAYMENT_METHODS.includes(body.paymentMethod)) {
        return NextResponse.json(
          { error: "Invalid amount or payment method." },
          { status: 400 }
        );
      }
      const amount = Number(body.amount);
      if (!Number.isFinite(amount) || amount < 1) {
        return NextResponse.json({ error: "Please enter a valid amount (minimum 1)." }, { status: 400 });
      }
      body = {
        amount,
        paymentMethod: body.paymentMethod,
        note: body.note || null,
        campaignId: body.campaignId || null,
        donorName: body.donorName || token?.name || null,
        donorEmail: body.donorEmail || token?.email || null,
        userId: token?.id || null,
        screenshot: body.screenshot || null,
        status: "pending",
        currency: body.currency || "PKR",
      };
    }

    await connectDB();
    const donation = await Donation.create(body);
    return NextResponse.json({ success: true, donation: { id: donation._id, ...donation.toObject() } });
  } catch (e) {
    console.error("Donations POST error:", e);
    return NextResponse.json({ error: "Failed to create donation" }, { status: 500 });
  }
}
