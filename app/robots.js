const baseUrl = process.env.NEXT_PUBLIC_APP_URL || "https://khidmateinsaniyat.org";

export default function robots() {
  return {
    rules: {
      userAgent: "*",
      allow: "/",
    },
    sitemap: `${baseUrl}/sitemap.xml`,
  };
}
