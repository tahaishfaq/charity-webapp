import { campaigns } from "@/lib/campaigns";

const baseUrl = process.env.NEXT_PUBLIC_APP_URL || "https://khidmateinsaniyat.org";

const staticRoutes = [
  { path: "/", changeFrequency: "weekly", priority: 1 },
  { path: "/about", changeFrequency: "monthly", priority: 0.9 },
  { path: "/contact", changeFrequency: "monthly", priority: 0.8 },
  { path: "/donate", changeFrequency: "weekly", priority: 0.9 },
  { path: "/donations", changeFrequency: "weekly", priority: 0.9 },
  { path: "/privacy", changeFrequency: "yearly", priority: 0.3 },
  { path: "/terms", changeFrequency: "yearly", priority: 0.3 },
  { path: "/cookies", changeFrequency: "yearly", priority: 0.3 },
  { path: "/refund", changeFrequency: "yearly", priority: 0.3 },
  { path: "/donation-policy", changeFrequency: "yearly", priority: 0.3 },
];

export default function sitemap() {
  const now = new Date();
  const entries = staticRoutes.map(({ path, changeFrequency, priority }) => ({
    url: `${baseUrl}${path}`,
    lastModified: now,
    changeFrequency,
    priority,
  }));

  const campaignEntries = campaigns.map((c) => ({
    url: `${baseUrl}/donations/${c.id}`,
    lastModified: now,
    changeFrequency: "weekly",
    priority: 0.8,
  }));

  return [...entries, ...campaignEntries];
}
