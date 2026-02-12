import Link from "next/link";
import Image from "next/image";
import { Button } from "@/components/ui/button";
import { Progress } from "@/components/ui/progress";
import { Card, CardContent, CardFooter } from "@/components/ui/card";
import { Badge } from "@/components/ui/badge";
import { ArrowRight } from "lucide-react";
import { campaigns } from "@/lib/campaigns";

export function Donation() {
    return (
        <section className="py-20 lg:py-32 bg-white">
            <div className="container px-4 md:px-6 mx-auto">
                {/* Header: two-column intro */}
                <div className="grid lg:grid-cols-2 gap-10 lg:gap-16 items-end mb-16">
                    <div className="space-y-3">
                        <h2 className="text-3xl md:text-4xl lg:text-5xl font-heading font-bold text-secondary leading-tight">
                            Join Our Campaigns to Transform Lives
                        </h2>
                        <p className="text-muted-foreground text-lg">
                            Become a valued member and help us transform lives in need.
                        </p>
                    </div>
                    <div className="space-y-6">
                        <p className="text-muted-foreground leading-relaxed max-w-xl">
                            From building schools to providing clean water, our donation programs empower vulnerable communities around the world. Every contribution, big or small, creates a real difference.
                        </p>
                        <Button variant="outline" size="lg" className="rounded-lg border-2 font-bold" asChild>
                            <Link href="/donations">
                                View Donations <ArrowRight className="ml-2 h-4 w-4" />
                            </Link>
                        </Button>
                    </div>
                </div>

                {/* Campaign cards */}
                <div className="grid md:grid-cols-3 gap-8">
                    {campaigns.map((campaign) => {
                        const percent = Math.round((campaign.raised / campaign.goal) * 100);
                        return (
                            <Card key={campaign.id} className="border shadow-md hover:shadow-lg transition-shadow rounded-2xl overflow-hidden group">
                                <div className="relative h-56 bg-muted">
                                    <Image
                                        src={campaign.image}
                                        alt={campaign.alt}
                                        fill
                                        className="object-cover"
                                    />
                                    <Badge className="absolute top-4 left-4 bg-secondary text-white hover:bg-secondary border-0 font-bold px-3 py-1 rounded-md">
                                        {campaign.category}
                                    </Badge>
                                </div>
                                <CardContent className="p-6 space-y-4">
                                    <h3 className="text-xl font-heading font-bold text-secondary leading-tight group-hover:text-primary transition-colors">
                                        {campaign.title}
                                    </h3>
                                    <p className="text-muted-foreground text-sm leading-relaxed">
                                        {campaign.description}
                                    </p>
                                    <div className="space-y-2">
                                        <div className="flex items-center justify-between gap-2">
                                            <Progress value={percent} className="h-2 flex-1" />
                                            <span className="text-sm text-muted-foreground font-medium shrink-0">
                                                {percent}%
                                            </span>
                                        </div>
                                        <div className="flex justify-between text-sm font-bold text-secondary">
                                            <span>Goal: ${campaign.goal.toLocaleString("en-US", { minimumFractionDigits: 2 })}</span>
                                            <span>Raised: ${campaign.raised.toLocaleString("en-US", { minimumFractionDigits: 2 })}</span>
                                        </div>
                                    </div>
                                </CardContent>
                                <CardFooter className="p-6 pt-0">
                                    <Button variant="outline" className="w-full rounded-lg border-2 font-bold h-11" asChild>
                                        <Link href={`/donations/${campaign.id}`}>Donate Now</Link>
                                    </Button>
                                </CardFooter>
                            </Card>
                        );
                    })}
                </div>
            </div>
        </section>
    );
}
