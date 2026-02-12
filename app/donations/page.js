import Link from "next/link";
import Image from "next/image";
import { Header } from "@/components/layout/Header";
import { Footer } from "@/components/layout/Footer";
import { Button } from "@/components/ui/button";
import { Progress } from "@/components/ui/progress";
import { Card, CardContent, CardFooter } from "@/components/ui/card";
import { Badge } from "@/components/ui/badge";
import { campaigns } from "@/lib/campaigns";

export const metadata = {
  title: "Campaigns | Khidmateinsaniyat",
  description: "Join our campaigns to transform lives. Support education, food aid, and emergency relief.",
};

export default function DonationsListingPage() {
    return (
        <div className="min-h-screen flex flex-col font-sans">
            <Header />
            <main className="flex-1 py-16 md:py-24 bg-white" id="main">
                <div className="container px-4 md:px-6 mx-auto">
                    <div className="mb-12">
                        <h1 className="text-3xl md:text-4xl font-heading font-bold text-secondary mb-2">
                            Donation Campaigns
                        </h1>
                        <p className="text-muted-foreground text-lg max-w-2xl">
                            Choose a campaign to support. Every contribution creates real change for children and families in need.
                        </p>
                    </div>
                    <div className="grid md:grid-cols-2 lg:grid-cols-3 gap-8">
                        {campaigns.map((campaign) => {
                            const percent = Math.round((campaign.raised / campaign.goal) * 100);
                            return (
                                <Card key={campaign.id} className="border shadow-md hover:shadow-lg transition-shadow rounded-2xl overflow-hidden group">
                                    <Link href={`/donations/${campaign.id}`} className="block">
                                        <div className="relative h-56 bg-muted">
                                            <Image src={campaign.image} alt={campaign.alt} fill className="object-cover" />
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
                </div>
            </main>
            <Footer />
        </div>
    );
}
