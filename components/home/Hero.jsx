import Link from "next/link";
import { Button } from "@/components/ui/button";
import { ArrowRight } from "lucide-react";

export function Hero() {
    return (
        <section className="relative w-full overflow-hidden bg-[#F3F5F7]">
            <div className="grid lg:grid-cols-2 min-h-[calc(100vh-140px)]">

                {/* Left Content */}
                <div className="flex flex-col justify-center px-4 md:px-12 lg:px-20 pt-32 pb-20 lg:py-0 lg:pt-28">
                    <div className="space-y-6 max-w-xl">
                        <p className="text-muted-foreground font-medium text-sm tracking-wide">
                            Together, we can bring hope and change
                        </p>

                        <h1 className="text-5xl md:text-6xl lg:text-7xl font-heading font-bold text-secondary leading-[1.1] tracking-tight">
                            Together we rise, <br />
                            protect futures, share <br />
                            hope, build change
                        </h1>

                        <p className="text-muted-foreground text-lg leading-relaxed max-w-md">
                            We are committed to protecting children, providing education,
                            healthcare, and safe environments where they can grow with
                            dignity and opportunity.
                        </p>

                        <div className="flex flex-wrap items-center gap-8 pt-4">
                            <Button size="lg" className="rounded-full px-8 text-base font-bold bg-primary hover:bg-primary/90 text-white h-12 shadow-md">
                                Donate Now <ArrowRight className="ml-2 h-4 w-4" />
                            </Button>

                            <div className="flex items-center gap-3">
                                <div className="flex -space-x-3">
                                    {[1, 2, 3].map((i) => (
                                        <div key={i} className="w-10 h-10 rounded-full border-2 border-white overflow-hidden bg-gray-200">
                                            {/* Placeholder for actual avatars */}
                                            <img src={`https://i.pravatar.cc/100?img=${i + 10}`} alt="Donor" className="w-full h-full object-cover" />
                                        </div>
                                    ))}
                                </div>
                                <div className="text-xs font-medium leading-tight">
                                    <span className="font-bold text-secondary block">12.4K caring people donated</span>
                                    <span className="text-muted-foreground">Join the movement today</span>
                                </div>
                            </div>
                        </div>

                        <div className="pt-12">
                            <div className="flex items-baseline gap-2">
                                <span className="text-5xl font-heading font-bold text-secondary">50 M+</span>
                            </div>
                            <p className="text-xs text-muted-foreground max-w-[250px] mt-2">
                                With community support and lasting care, we provide children with food, education.
                            </p>
                            <p className="text-[10px] font-bold uppercase tracking-wider text-secondary mt-4">
                                Protecting childhood with care, dignity, and love.
                            </p>
                        </div>
                    </div>
                </div>

                {/* Right Image */}
                <div className="relative h-[500px] lg:h-auto w-full bg-gray-200">
                    {/* Placeholder for the child image - In production use next/image */}
                    <div className="absolute inset-0 bg-neutral-300">
                        <img
                            src="/images/hero.jpg"
                            alt="Smiling child"
                            className="w-full h-full object-cover"
                        />
                    </div>
                </div>

            </div>
        </section>
    );
}
