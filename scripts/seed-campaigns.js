/**
 * Seed script for campaigns.
 * Run: node scripts/seed-campaigns.js
 * Requires MONGODB_URI env var.
 */
import "dotenv/config";
import mongoose from "mongoose";

const campaignSchema = new mongoose.Schema(
  {
    title: { type: String, required: true, trim: true },
    description: { type: String, required: true, trim: true },
    longDescription: { type: String, trim: true },
    category: { type: String, enum: ["Education", "Food Aid", "Emergency", "Health", "Community"], required: true },
    goal: { type: Number, required: true, min: 1 },
    raised: { type: Number, default: 0, min: 0 },
    image: { type: String, trim: true },
    alt: { type: String, trim: true },
    isActive: { type: Boolean, default: true },
    featured: { type: Boolean, default: false },
  },
  { timestamps: true }
);

const Campaign = mongoose.models?.Campaign || mongoose.model("Campaign", campaignSchema);

const SEED_DATA = [
  {
    title: "Orphan care essentials",
    description: "Support orphanages with monthly essentials. Every contribution makes a big difference.",
    longDescription:
      "Our Orphan Care Essentials campaign provides ongoing support to orphanages with monthly supplies including food, clothing, educational materials, and hygiene products. We work with local partners to ensure every child has access to safety, care, and opportunity for a brighter future.",
    category: "Education",
    goal: 45000,
    raised: 2390,
    image: "https://images.unsplash.com/photo-1497486751825-1233682d5d80?w=800&q=80",
    alt: "Child smiling",
    isActive: true,
    featured: true,
  },
  {
    title: "Infant nutrition help",
    description: "Supply baby food to struggling families. Every contribution makes a big difference.",
    longDescription:
      "Infant Nutrition Help ensures that families in crisis can feed their youngest children. We distribute formula, nutritious baby food, and support breastfeeding education. No child should go hungry in their first years of life.",
    category: "Food Aid",
    goal: 150000,
    raised: 26016,
    image: "https://images.unsplash.com/photo-1587654780291-39c9404d746b?q=80&w=800&auto=format&fit=crop",
    alt: "Infant nutrition",
    isActive: true,
    featured: true,
  },
  {
    title: "Emergency medical rides",
    description: "Provide transport for medical emergencies. Every contribution makes a big difference.",
    longDescription:
      "When every minute counts, our Emergency Medical Rides program gets patients to hospitals quickly. We fund ambulances, fuel, and trained drivers in underserved areas so that critical care is never out of reach.",
    category: "Emergency",
    goal: 150000,
    raised: 24580,
    image: "https://images.unsplash.com/photo-1579684385127-1ef15d508118?q=80&w=800&auto=format&fit=crop",
    alt: "Emergency medical",
    isActive: true,
    featured: false,
  },
];

async function seed() {
  const uri = process.env.MONGODB_URI;
  if (!uri) {
    console.error("Set MONGODB_URI in .env or .env.local");
    process.exit(1);
  }

  await mongoose.connect(uri);
  console.log("Connected to MongoDB");

  const existing = await Campaign.countDocuments();
  if (existing > 0) {
    console.log(`${existing} campaigns already exist. Skipping seed.`);
  } else {
    await Campaign.insertMany(SEED_DATA);
    console.log(`Seeded ${SEED_DATA.length} campaigns.`);
  }

  await mongoose.disconnect();
  console.log("Done.");
}

seed().catch((e) => {
  console.error(e);
  process.exit(1);
});
