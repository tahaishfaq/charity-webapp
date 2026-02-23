import { v2 as cloudinary } from "cloudinary";

if (process.env.CLOUDINARY_CLOUD_NAME) {
  cloudinary.config({
    cloud_name: process.env.CLOUDINARY_CLOUD_NAME,
    api_key: process.env.CLOUDINARY_API_KEY,
    api_secret: process.env.CLOUDINARY_API_SECRET,
  });
}

/**
 * Upload a single image (buffer or data URI) to Cloudinary.
 * @param {Buffer} buffer - File buffer
 * @param {string} [folder] - Optional folder in Cloudinary (e.g. "profile", "campaigns")
 * @param {string} [mimeType] - MIME type for data URI (e.g. "image/jpeg")
 * @returns {Promise<{ url: string, public_id: string }>}
 */
export async function uploadImage(buffer, folder = "uploads", mimeType = "image/jpeg") {
  const dataUri = `data:${mimeType};base64,${buffer.toString("base64")}`;
  const result = await cloudinary.uploader.upload(dataUri, {
    folder,
    resource_type: "image",
  });
  if (!result?.secure_url) throw new Error("No URL returned");
  return { url: result.secure_url, public_id: result.public_id };
}

export { cloudinary };
