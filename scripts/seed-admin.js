/**
 * Seed default admin. Run: node scripts/seed-admin.js (from project root)
 * Loads MONGODB_URI from .env.local if dotenv is installed and .env.local exists.
 */
const path = require("path");
const root = path.join(__dirname, "..");
try {
  require("dotenv").config({ path: path.join(root, ".env.local") });
  if (!process.env.MONGODB_URI) require("dotenv").config({ path: path.join(root, ".env") });
} catch (_) {}
const mongoose = require("mongoose");
const bcrypt = require("bcryptjs");

const ADMIN_EMAIL = process.env.ADMIN_EMAIL || "admin@khidmateinsaniyat.org";
const ADMIN_PASSWORD = process.env.ADMIN_PASSWORD || "123456";
const ADMIN_NAME = process.env.ADMIN_NAME || "Admin";

const userSchema = new mongoose.Schema(
  {
    name: { type: String, trim: true },
    email: { type: String, required: true, unique: true, lowercase: true, trim: true },
    passwordHash: { type: String, required: true },
    role: { type: String, enum: ["donor", "admin"], default: "donor" },
    emailVerified: { type: Date, default: null },
    image: { type: String, default: null },
  },
  { timestamps: true }
);

const User = mongoose.models?.User || mongoose.model("User", userSchema);

async function seed() {
  const uri = process.env.MONGODB_URI;
  if (!uri) {
    console.error("Set MONGODB_URI in .env.local");
    process.exit(1);
  }
  await mongoose.connect(uri);
  const existing = await User.findOne({ email: ADMIN_EMAIL });
  if (existing) {
    if (existing.role === "admin") {
      console.log("Admin already exists:", ADMIN_EMAIL);
      process.exit(0);
    }
    existing.role = "admin";
    existing.passwordHash = await bcrypt.hash(ADMIN_PASSWORD, 12);
    await existing.save();
    console.log("Updated user to admin:", ADMIN_EMAIL);
  } else {
    await User.create({
      email: ADMIN_EMAIL,
      name: ADMIN_NAME,
      role: "admin",
      passwordHash: await bcrypt.hash(ADMIN_PASSWORD, 12),
    });
    console.log("Created admin:", ADMIN_EMAIL, "password:", ADMIN_PASSWORD);
  }
  process.exit(0);
}

seed().catch((e) => {
  console.error(e);
  process.exit(1);
});
