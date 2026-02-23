import Link from "next/link";
import Image from "next/image";
import { Button } from "@/components/ui/button";
import { ArrowRight, Check, Heart } from "lucide-react";

export function About() {
    return (
        <section className="py-10 lg:py-18 bg-white overflow-hidden">
            <div className="container px-4 md:px-6 mx-auto">
                <div className="grid lg:grid-cols-2 gap-12 lg:gap-16 items-center">

                    {/* Left Content */}
                    <div className="space-y-8">
                        <div className="space-y-4">
                            <span className="text-primary font-bold tracking-wider uppercase text-sm">
                                Creating sustainable impact together.
                            </span>
                            <h2 className="text-4xl md:text-5xl font-heading font-bold text-secondary leading-tight">
                                Opportunity to change the lives of others
                            </h2>
                        </div>

                        <p className="text-muted-foreground leading-relaxed text-lg">
                            We partner with local teams to reach those in need. Together, we share vital resources
                            and help build futures filled with hope, care, dignity, lasting positive change,
                            resilience, empowerment, unity, compassion, and strength.
                        </p>

                        <div className="space-y-4">
                            {[
                                "500m liters of water provided through communities",
                                "4000+ houses built for the poor people",
                                "700+ schools built for underserved children"
                            ].map((item, i) => (
                                <div key={i} className="flex items-center gap-3">
                                    <div className="w-6 h-6 rounded bg-gray-100 flex items-center justify-center shrink-0">
                                        <Check className="w-3.5 h-3.5 text-secondary" />
                                    </div>
                                    <span className="font-medium text-secondary">{item}</span>
                                </div>
                            ))}
                        </div>

                        <Button size="lg" className="rounded-full px-8 font-bold bg-primary hover:bg-primary/90 text-white h-12 shadow-sm mt-4" asChild>
                            <Link href="/about">Read More <ArrowRight className="ml-2 h-4 w-4" /></Link>
                        </Button>
                    </div>

                    {/* Right Image */}
                    <div className="relative">
                        <div className="relative rounded-2xl overflow-hidden aspect-4/5 md:aspect-square shadow-sm">
                            <Image
                                src="https://images.unsplash.com/photo-1593113598332-cd288d649433?q=80&w=2070&auto=format&fit=crop"
                                alt="Volunteers distributing food"
                                fill
                                className="object-cover"
                                sizes="(max-width: 1024px) 100vw, 50vw"
                                loading="lazy"
                            />
                        </div>

                        {/* Floating Card */}
                        <div className="absolute top-1/2 -translate-y-1/2 -left-12 hidden lg:block bg-white p-6 rounded-xl shadow-sm max-w-[280px]">
                            <div className="flex items-start gap-4">
                                <div className="w-12 h-12 shrink-0 rounded-full border-2 border-dashed border-primary flex items-center justify-center">
                                    <Heart className="w-6 h-6 text-primary fill-primary/20" />
                                </div>
                                <div>
                                    <span className="block text-2xl font-bold font-heading text-secondary mb-1">
                                        250k+
                                    </span>
                                    <span className="font-bold text-sm text-secondary block mb-1">
                                        meals distributed
                                    </span>
                                    <p className="text-xs text-muted-foreground leading-relaxed">
                                        Nutritious food lovingly shared with care, dignity and hope.
                                    </p>
                                </div>
                            </div>
                        </div>
                    </div>

                </div>
            </div>
        </section>
    );
}
