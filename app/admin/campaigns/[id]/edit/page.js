import { connectDB } from "@/lib/db";
import { Campaign } from "@/models/Campaign";
import { notFound } from "next/navigation";
import { EditCampaignForm } from "./EditCampaignForm";

export default async function EditCampaignPage({ params }) {
  const { id } = await params;
  await connectDB();
  const campaign = await Campaign.findById(id).lean();
  if (!campaign) notFound();

  const serialized = {
    _id: String(campaign._id),
    title: campaign.title,
    description: campaign.description,
    longDescription: campaign.longDescription || "",
    category: campaign.category,
    goal: campaign.goal,
    image: campaign.image || "",
    alt: campaign.alt || "",
    isActive: campaign.isActive,
    featured: campaign.featured,
  };

  return (
    <div className="space-y-8">
      <div>
        <h1 className="text-3xl md:text-4xl font-heading font-bold text-secondary leading-tight mb-2">
          Edit Campaign
        </h1>
        <p className="text-muted-foreground text-lg">Update campaign details.</p>
      </div>
      <EditCampaignForm campaign={serialized} />
    </div>
  );
}
