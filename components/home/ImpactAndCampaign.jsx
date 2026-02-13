import Link from "next/link";
import Image from "next/image";
import { Button } from "@/components/ui/button";
import { Progress } from "@/components/ui/progress";
import { ArrowRight, Check } from "lucide-react";

export function ImpactAndCampaign() {
    return (
        <>
            {/* Upper Section: Building hope / Children Reached */}
            <section className="py-10 lg:py-18 bg-white overflow-hidden">
                <div className="container px-4 md:px-6 mx-auto">
                    <div className="grid lg:grid-cols-2 gap-12 lg:gap-16 items-center">

                        {/* Left Content */}
                        <div className="space-y-6 max-w-xl">
                            <span className="text-primary font-bold tracking-wider uppercase text-sm">
                                Together for every child&apos;s future.
                            </span>
                            <h2 className="text-4xl md:text-5xl font-heading font-bold text-secondary leading-tight">
                                Building hope, protecting dreams. Giving children brighter tomorrows.
                            </h2>
                            <p className="text-muted-foreground leading-relaxed text-lg">
                                We work to protect children, restore hope, and give them tools to grow stronger. With your support, every smile creates a lasting change for the future ahead.
                            </p>
                            <ul className="space-y-3">
                                {[
                                    "Safe homes and brighter futures.",
                                    "Access to education and healthcare.",
                                ].map((item, i) => (
                                    <li key={i} className="flex items-center gap-3">
                                        <div className="w-6 h-6 rounded-full bg-primary/10 flex items-center justify-center shrink-0">
                                            <Check className="w-3.5 h-3.5 text-primary" />
                                        </div>
                                        <span className="font-medium text-secondary">{item}</span>
                                    </li>
                                ))}
                            </ul>
                            <Button size="lg" className="rounded-lg px-8 font-bold bg-primary hover:bg-primary/90 text-white h-12 mt-2" asChild>
                                <Link href="/about">
                                    Read More <ArrowRight className="ml-2 h-4 w-4" />
                                </Link>
                            </Button>
                        </div>

                        {/* Right: Image + Statistics Box */}
                        <div className="relative">
                            <div className="relative rounded-2xl overflow-hidden aspect-4/5 md:aspect-square shadow-sm">
                                <Image
                                    src="/images/smiling-boy.jpg"
                                    alt="Smiling child"
                                    fill
                                    className="object-cover"
                                    sizes="(max-width: 1024px) 100vw, 50vw"
                                    loading="lazy"
                                />
                            </div>
                            {/* Floating stats card - upper right */}
                            <div className="absolute top-6 right-6 md:top-8 md:right-8 bg-white p-6 rounded-xl shadow-sm max-w-[260px]">
                                <span className="block text-3xl font-heading font-bold text-primary mb-1">40 M+</span>
                                <span className="font-bold text-secondary block mb-2">Children Reached</span>
                                <p className="text-xs text-muted-foreground leading-relaxed">
                                    Through food, shelter, and education, we help children live safer lives filled with hope and care.
                                </p>
                            </div>
                        </div>
                    </div>
                </div>
            </section>

            {/* Lower Section: Campaign card on full-bleed image */}
            <section className="relative min-h-[480px] md:min-h-[520px] flex items-center">
                <div className="absolute inset-0">
                    <Image
                        src="https://images.unsplash.com/photo-1555252333-9f8e92e65df9?q=80&w=2070&auto=format&fit=crop"
                        alt="Child"
                        fill
                        className="object-cover"
                        sizes="100vw"
                        loading="lazy"
                    />
                    <div className="absolute inset-0 bg-black/40" aria-hidden />
                </div>
                <div className="container relative px-4 md:px-6 mx-auto py-16">
                    <div className="max-w-md">
                        <div className="bg-white rounded-xl shadow-sm p-8 space-y-6">
                            <h3 className="text-xl font-heading font-bold text-secondary">
                                Village sanitation
                            </h3>
                            <p className="text-muted-foreground text-sm leading-relaxed">
                                Build clean toilets in villages. Every contribution makes a big difference.
                            </p>
                            <div className="space-y-2">
                                <Progress value={0} className="h-2" />
                                <p className="text-right text-xs text-muted-foreground font-medium">0%</p>
                            </div>
                            <div className="flex justify-between gap-4 text-sm">
                                <div>
                                    <p className="text-muted-foreground text-xs">Goal</p>
                                    <p className="font-bold text-secondary">$150,000.00</p>
                                </div>
                                <div className="text-right">
                                    <p className="text-muted-foreground text-xs">Raised</p>
                                    <p className="font-bold text-secondary">$500.00</p>
                                </div>
                            </div>
                            <Button
                                variant="outline"
                                className="w-full rounded-lg font-bold border-2 border-secondary text-secondary hover:bg-secondary hover:text-white h-12"
                                asChild
                            >
                                <Link href="/donations">DONATE NOW</Link>
                            </Button>
                            {/* Carousel indicators */}
                            <div className="flex justify-center gap-2 pt-2">
                                {[1, 2, 3].map((i) => (
                                    <span
                                        key={i}
                                        className={`inline-block w-2 h-2 rounded-full ${i === 1 ? "bg-secondary" : "bg-secondary/30"}`}
                                        aria-hidden
                                    />
                                ))}
                            </div>
                        </div>
                    </div>
                </div>
            </section>
        </>
    );
}
