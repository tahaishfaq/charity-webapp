import Link from "next/link";
import Image from "next/image";
import { notFound } from "next/navigation";
import { Header } from "@/components/layout/Header";
import { Footer } from "@/components/layout/Footer";
import { Progress } from "@/components/ui/progress";
import { Badge } from "@/components/ui/badge";
import { connectDB } from "@/lib/db";
import { Campaign } from "@/models/Campaign";
import { Donation } from "@/models/Donation";
import { DonationFormCard } from "@/components/donations/DonationFormCard";

export async function generateMetadata({ params }) {
  const { id } = await params;
  await connectDB();
  const campaign = await Campaign.findById(id).lean().catch(() => null);
  if (!campaign) return { title: "Campaign | Khidmateinsaniyat" };
  return {
    title: `${campaign.title} | Khidmateinsaniyat`,
    description: campaign.description,
  };
}

export default async function SingleDonationPage({ params }) {
  const { id } = await params;
  await connectDB();
  const campaign = await Campaign.findById(id).lean().catch(() => null);
  if (!campaign) notFound();

  const agg = await Donation.aggregate([
    { $match: { campaignId: String(campaign._id), status: "completed" } },
    { $group: { _id: null, total: { $sum: "$amount" } } },
  ]);
  const raised = (agg[0]?.total || 0) + (campaign.raised || 0);
  const percent = campaign.goal > 0 ? Math.round((raised / campaign.goal) * 100) : 0;

  return (
    <div className="min-h-screen flex flex-col font-sans">
      <Header />
      <main className="flex-1 pt-20 md:pt-24 py-16 md:py-24 bg-white" id="main">
        <div className="container px-4 md:px-6 mx-auto">
          <Link href="/donations" className="inline-flex items-center text-muted-foreground hover:text-primary text-sm font-medium mb-8">
            ← Back to campaigns
          </Link>
          <div className="grid lg:grid-cols-5 gap-12 lg:gap-16">
            <div className="lg:col-span-3 space-y-8">
              <div className="relative rounded-2xl overflow-hidden aspect-video bg-muted">
                {campaign.image && <Image src={campaign.image} alt={campaign.alt || campaign.title} fill className="object-cover" />}
                <Badge className="absolute top-4 left-4 bg-secondary text-white border-0 font-bold px-3 py-1 rounded-md">
                  {campaign.category}
                </Badge>
              </div>
              <div>
                <h1 className="text-3xl md:text-4xl font-heading font-bold text-secondary mb-4">
                  {campaign.title}
                </h1>
                <p className="text-muted-foreground text-lg leading-relaxed">
                  {campaign.longDescription || campaign.description}
                </p>
              </div>
              <div className="rounded-xl border bg-muted/30 p-6 space-y-3">
                <div className="flex justify-between text-sm font-bold text-secondary">
                  <span>Goal: ${campaign.goal.toLocaleString("en-US", { minimumFractionDigits: 2 })}</span>
                  <span>Raised: ${raised.toLocaleString("en-US", { minimumFractionDigits: 2 })}</span>
                </div>
                <Progress value={Math.min(percent, 100)} className="h-3" />
                <p className="text-sm text-muted-foreground font-medium">{percent}% funded</p>
              </div>
            </div>
            <div className="lg:col-span-2 lg:sticky lg:top-28">
              <DonationFormCard campaignId={String(campaign._id)} />
            </div>
          </div>
        </div>
      </main>
      <Footer />
    </div>
  );
}
