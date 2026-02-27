import Link from "next/link";
import Image from "next/image";
import { Header } from "@/components/layout/Header";
import { Footer } from "@/components/layout/Footer";
import { Button } from "@/components/ui/button";
import { Progress } from "@/components/ui/progress";
import { Card, CardContent, CardFooter } from "@/components/ui/card";
import { Badge } from "@/components/ui/badge";
import { connectDB } from "@/lib/db";
import { Campaign } from "@/models/Campaign";

export const metadata = {
  title: "Campaigns | Khidmateinsaniyat",
  description: "Join our campaigns to transform lives. Support education, food aid, and emergency relief.",
};

export default async function DonationsListingPage() {
  await connectDB();
  const now = new Date();
  const all = await Campaign.find({ isActive: true }).sort({ createdAt: -1 }).lean();
  const campaigns = all.filter((c) => {
    const start = c.startDate ? new Date(c.startDate) : null;
    const end = c.endDate ? new Date(c.endDate) : null;
    if (start && start > now) return false;
    if (end && end < now) return false;
    return true;
  });

  return (
    <div className="min-h-screen flex flex-col font-sans">
      <Header />
      <main className="flex-1 pt-20 md:pt-24 py-16 md:py-24 bg-white" id="main">
        <div className="container px-4 md:px-6 mx-auto">
          <div className="mb-12">
            <h1 className="text-3xl md:text-4xl font-heading font-bold text-secondary mb-2">
              Donation Campaigns
            </h1>
            <p className="text-muted-foreground text-lg max-w-2xl">
              Choose a campaign to support. Every contribution creates real change for children and families in need.
            </p>
          </div>

          {campaigns.length === 0 ? (
            <p className="text-muted-foreground text-center py-12">No active campaigns at the moment. Check back soon!</p>
          ) : (
            <div className="grid md:grid-cols-2 lg:grid-cols-3 gap-8">
              {campaigns.map((campaign) => {
                const id = String(campaign._id);
                const percent = campaign.goal > 0 ? Math.round((campaign.raised / campaign.goal) * 100) : 0;
                return (
                  <Card key={id} className="border shadow-md rounded-2xl overflow-hidden group card-hover">
                    <Link href={`/donations/${id}`} className="block">
                      <div className="relative h-56 bg-muted overflow-hidden">
                        {campaign.image && <Image src={campaign.image} alt={campaign.alt || campaign.title} fill className="object-cover transition-transform duration-300 group-hover:scale-105" />}
                        <Badge className="absolute top-4 left-4 bg-secondary text-white border-0 font-bold px-3 py-1 rounded-md">
                          {campaign.category}
                        </Badge>
                      </div>
                      <CardContent className="p-6 space-y-4">
                        <h2 className="text-xl font-heading font-bold text-secondary leading-tight group-hover:text-primary transition-colors">
                          {campaign.title}
                        </h2>
                        <p className="text-muted-foreground text-sm leading-relaxed line-clamp-2">
                          {campaign.description}
                        </p>
                        <div className="space-y-2">
                          <div className="flex items-center justify-between gap-2">
                            <Progress value={percent} className="h-2 flex-1" />
                            <span className="text-sm text-muted-foreground font-medium">{percent}%</span>
                          </div>
                          <div className="flex justify-between text-sm font-bold text-secondary">
                            <span>Goal: ${campaign.goal.toLocaleString("en-US", { minimumFractionDigits: 2 })}</span>
                            <span>Raised: ${campaign.raised.toLocaleString("en-US", { minimumFractionDigits: 2 })}</span>
                          </div>
                        </div>
                      </CardContent>
                      <CardFooter className="p-6 pt-0">
                        <Button variant="outline" className="w-full rounded-lg border-2 font-bold h-11">
                          Donate Now
                        </Button>
                      </CardFooter>
                    </Link>
                  </Card>
                );
              })}
            </div>
          )}
        </div>
      </main>
      <Footer />
    </div>
  );
}
