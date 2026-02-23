"use client";

import { useState } from "react";
import { useRouter } from "next/navigation";
import Image from "next/image";
import { Card, CardContent } from "@/components/ui/card";
import { Input } from "@/components/ui/input";
import { Label } from "@/components/ui/label";
import { Button } from "@/components/ui/button";
import { Textarea } from "@/components/ui/textarea";
import { Checkbox } from "@/components/ui/checkbox";
import { Loader2, Upload } from "lucide-react";
import { toast } from "sonner";

const CATEGORIES = ["Education", "Food Aid", "Emergency", "Health", "Community"];

export default function NewCampaignPage() {
  const router = useRouter();
  const [loading, setLoading] = useState(false);
  const [error, setError] = useState(null);
  const [campaignImageUrl, setCampaignImageUrl] = useState("");
  const [uploadingImage, setUploadingImage] = useState(false);

  async function handleImageUpload(e) {
    const file = e.target.files?.[0];
    if (!file) return;
    if (!file.type.startsWith("image/")) {
      toast.error("Please select an image (JPEG, PNG, GIF, WebP).");
      return;
    }
    setUploadingImage(true);
    try {
      const formData = new FormData();
      formData.append("file", file);
      formData.append("folder", "campaigns");
      const res = await fetch("/api/upload", { method: "POST", body: formData });
      if (!res.ok) {
        const data = await res.json();
        throw new Error(data.error || "Upload failed");
      }
      const { url } = await res.json();
      setCampaignImageUrl(url);
      toast.success("Image uploaded.");
    } catch (err) {
      toast.error(err.message);
    } finally {
      setUploadingImage(false);
    }
  }

  async function handleSubmit(e) {
    e.preventDefault();
    setError(null);
    setLoading(true);
    const fd = new FormData(e.target);
    const body = {
      title: fd.get("title"),
      description: fd.get("description"),
      longDescription: fd.get("longDescription"),
      category: fd.get("category"),
      goal: Number(fd.get("goal")),
      image: campaignImageUrl || fd.get("image") || "",
      alt: fd.get("alt"),
      featured: fd.get("featured") === "on",
      startDate: fd.get("startDate") || null,
      endDate: fd.get("endDate") || null,
    };
    try {
      const res = await fetch("/api/campaigns", {
        method: "POST",
        headers: { "Content-Type": "application/json" },
        body: JSON.stringify(body),
      });
      if (!res.ok) {
        const data = await res.json();
        throw new Error(data.error || "Failed to create campaign");
      }
      toast.success("Campaign created.");
      router.push("/admin/campaigns");
      router.refresh();
    } catch (err) {
      setError(err.message);
    } finally {
      setLoading(false);
    }
  }

  return (
    <div className="space-y-8">
      <div>
        <h1 className="text-3xl md:text-4xl font-heading font-bold text-secondary leading-tight mb-2">
          New Campaign
        </h1>
        <p className="text-muted-foreground text-lg">Create a new fundraising campaign.</p>
      </div>

      <Card className="border-border bg-white max-w-2xl">
        <CardContent className="p-6 md:p-8">
          <form onSubmit={handleSubmit} className="space-y-5">
            <div className="space-y-2">
              <Label htmlFor="title">Title *</Label>
              <Input id="title" name="title" required placeholder="Campaign title" />
            </div>
            <div className="space-y-2">
              <Label htmlFor="description">Short description *</Label>
              <Input id="description" name="description" required placeholder="One-line summary" />
            </div>
            <div className="space-y-2">
              <Label htmlFor="longDescription">Long description</Label>
              <Textarea id="longDescription" name="longDescription" rows={4} placeholder="Full campaign description" />
            </div>
            <div className="grid grid-cols-2 gap-4">
              <div className="space-y-2">
                <Label htmlFor="category">Category *</Label>
                <select id="category" name="category" required className="flex h-9 w-full rounded-md border border-input bg-transparent px-3 py-1 text-sm shadow-xs transition-colors focus-visible:outline-none focus-visible:ring-[3px] focus-visible:ring-ring/50">
                  <option value="">Select…</option>
                  {CATEGORIES.map((cat) => (
                    <option key={cat} value={cat}>{cat}</option>
                  ))}
                </select>
              </div>
              <div className="space-y-2">
                <Label htmlFor="goal">Goal (amount) *</Label>
                <Input id="goal" name="goal" type="number" min={1} required placeholder="e.g. 50000" />
              </div>
            </div>
            <div className="grid grid-cols-2 gap-4">
              <div className="space-y-2">
                <Label htmlFor="startDate">Start date (optional)</Label>
                <Input id="startDate" name="startDate" type="date" />
              </div>
              <div className="space-y-2">
                <Label htmlFor="endDate">End date (optional)</Label>
                <Input id="endDate" name="endDate" type="date" />
              </div>
            </div>
            <div className="space-y-2">
              <Label>Campaign image</Label>
              <div className="flex flex-col gap-3">
                <div className="flex items-center gap-2">
                  <Label htmlFor="campaign-image-file" className="cursor-pointer flex items-center gap-2 px-3 py-2 rounded-md border border-input bg-muted/50 hover:bg-muted text-sm">
                    <Upload className="h-4 w-4" />
                    {uploadingImage ? "Uploading…" : "Upload image"}
                  </Label>
                  <input
                    id="campaign-image-file"
                    type="file"
                    accept="image/jpeg,image/png,image/gif,image/webp"
                    className="hidden"
                    onChange={handleImageUpload}
                    disabled={uploadingImage}
                  />
                </div>
                <div className="text-muted-foreground text-sm">or paste URL</div>
                <Input id="image" name="image" type="url" placeholder="https://…" onChange={(e) => setCampaignImageUrl(e.target.value)} value={campaignImageUrl} />
                {campaignImageUrl && (
                  <div className="relative w-full max-w-xs aspect-video rounded-md overflow-hidden border border-border bg-muted">
                    <Image src={campaignImageUrl} alt="Preview" fill className="object-cover" sizes="320px" />
                  </div>
                )}
              </div>
            </div>
            <div className="space-y-2">
              <Label htmlFor="alt">Image alt text</Label>
              <Input id="alt" name="alt" placeholder="Describe the image" />
            </div>
            <div className="flex items-center gap-2">
              <Checkbox id="featured" name="featured" />
              <Label htmlFor="featured" className="cursor-pointer">Featured campaign</Label>
            </div>
            {error && <p className="text-sm text-destructive">{error}</p>}
            <Button type="submit" disabled={loading}>
              {loading ? <><Loader2 className="w-4 h-4 animate-spin" /> Creating…</> : "Create Campaign"}
            </Button>
          </form>
        </CardContent>
      </Card>
    </div>
  );
}
