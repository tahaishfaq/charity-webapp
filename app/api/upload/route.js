import { NextResponse } from "next/server";
import { getToken } from "next-auth/jwt";
import { uploadImage } from "@/lib/cloudinary";

const MAX_SIZE = 5 * 1024 * 1024; // 5MB
const ALLOWED_TYPES = ["image/jpeg", "image/png", "image/gif", "image/webp"];

export async function POST(request) {
  try {
    const token = await getToken({ req: request, secret: process.env.NEXTAUTH_SECRET });
    if (!token?.id) {
      return NextResponse.json({ error: "Unauthorized" }, { status: 401 });
    }

    if (!process.env.CLOUDINARY_CLOUD_NAME || !process.env.CLOUDINARY_API_KEY || !process.env.CLOUDINARY_API_SECRET) {
      return NextResponse.json({ error: "Upload not configured" }, { status: 503 });
    }

    const formData = await request.formData();
    const folder = formData.get("folder")?.toString() || "uploads";
    const files = formData.getAll("file").filter(Boolean);
    const singleFile = formData.get("file");

    const toUpload = files.length ? files : (singleFile ? [singleFile] : []);

    if (toUpload.length === 0) {
      return NextResponse.json({ error: "No file(s) provided" }, { status: 400 });
    }

    const results = [];

    for (const file of toUpload) {
      if (typeof file === "string") continue;
      if (!ALLOWED_TYPES.includes(file.type)) {
        return NextResponse.json({ error: `Invalid type: ${file.type}. Allowed: ${ALLOWED_TYPES.join(", ")}` }, { status: 400 });
      }
      if (file.size > MAX_SIZE) {
        return NextResponse.json({ error: "File too large (max 5MB)" }, { status: 400 });
      }
      const buffer = Buffer.from(await file.arrayBuffer());
      const { url } = await uploadImage(buffer, folder, file.type);
      results.push({ url, name: file.name });
    }

    return NextResponse.json(
      results.length === 1 ? { url: results[0].url } : { urls: results.map((r) => r.url) }
    );
  } catch (e) {
    console.error("Upload error:", e);
    return NextResponse.json({ error: e.message || "Upload failed" }, { status: 500 });
  }
}
