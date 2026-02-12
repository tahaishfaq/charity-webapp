import { Button } from "@/components/ui/button";
import { Progress } from "@/components/ui/progress";
import { Card, CardContent, CardFooter, CardHeader } from "@/components/ui/card";
import { Badge } from "@/components/ui/badge";

const campaigns = [
    {
        id: 1,
        category: "Education",
        title: "Help children around the world access education",
        raised: 8500,
        goal: 10000,
        image: "bg-blue-50",
    },
    {
        id: 2,
        category: "Medical",
        title: "Provide essential medical care to those in need",
        raised: 4200,
        goal: 15000,
        image: "bg-green-50",
    },
    {
        id: 3,
        category: "Food",
        title: "Support meaningful food distribution programs",
        raised: 12000,
        goal: 12000,
        image: "bg-orange-50",
    },
];

export function Donation() {
    return (
        <section className="py-20 lg:py-32 bg-secondary/5">
            <div className="container px-4 md:px-6 mx-auto">
                <div className="text-center max-w-3xl mx-auto mb-16 space-y-4">
                    <h3 className="text-primary font-bold tracking-wider uppercase">Donation</h3>
                    <h2 className="text-3xl md:text-5xl font-heading font-bold text-secondary text-balance">
                        Featured Campaigns
                    </h2>
                </div>

                <div className="grid md:grid-cols-2 lg:grid-cols-3 gap-8">
                    {campaigns.map((campaign) => {
                        const percent = Math.round((campaign.raised / campaign.goal) * 100);
                        return (
                            <Card key={campaign.id} className="border-none shadow-md hover:shadow-xl transition-shadow rounded-3xl overflow-hidden group">
                                <div className={`h-64 ${campaign.image} relative`}>
                                    {/* Placeholder Image */}
                                    <div className="absolute inset-0 flex items-center justify-center text-muted-foreground/50">
                                        Campaign Image
                                    </div>
                                    <Badge className="absolute top-4 left-4 bg-white/90 text-primary hover:bg-white border-0 font-bold px-4 py-1.5 shadow-sm backdrop-blur-sm">
                                        {campaign.category}
                                    </Badge>
                                </div>

                                <CardContent className="p-8 space-y-6">
                                    <h3 className="text-2xl font-bold font-heading leading-tight group-hover:text-primary transition-colors">
                                        {campaign.title}
                                    </h3>

                                    <div className="space-y-2">
                                        <div className="flex justify-between text-sm font-bold text-secondary">
                                            <span>Raised: ${campaign.raised.toLocaleString()}</span>
                                            <span>Goal: ${campaign.goal.toLocaleString()}</span>
                                        </div>
                                        <Progress value={percent} className="h-2" />
                                        <div className="text-right text-xs text-muted-foreground font-medium">
                                            {percent}% Complete
                                        </div>
                                    </div>
                                </CardContent>

                                <CardFooter className="p-8 pt-0">
                                    <Button className="w-full rounded-full font-bold bg-secondary hover:bg-primary text-white h-12 transition-colors">
                                        Donate Now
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
