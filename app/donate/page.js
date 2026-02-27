import { Header } from "@/components/layout/Header";
import { Footer } from "@/components/layout/Footer";
import { DonationFormCard } from "@/components/donations/DonationFormCard";

export const metadata = {
  title: "Donate | Khidmateinsaniyat",
  description: "Support children with education, health, and emergency aid. Every contribution makes a difference.",
};

const impactAreas = [
    { title: "Education", description: "Helping children access safe schools, books, and brighter learning, opening doors to endless opportunities." },
    { title: "Health & Care", description: "Providing clean water, nutrition, and medical support for children, ensuring healthier and happier lives." },
    { title: "Emergency Aid", description: "Protecting kids during crises, disasters, and urgent hardships, giving them safety and hope to recover." },
    { title: "Community Support", description: "Empowering families and volunteers to build safe, strong futures, creating unity and resilience together." },
];

export default function DonatePage() {
    return (
        <div className="min-h-screen flex flex-col font-sans">
            <Header />
            <main className="flex-1 pt-20 md:pt-24 py-16 md:py-24 bg-white" id="main">
                <div className="container px-4 md:px-6 mx-auto">
                    <div className="grid lg:grid-cols-5 gap-12 lg:gap-16 items-start">
                        <div className="lg:col-span-3 space-y-8">
                            <span className="text-primary font-bold tracking-wider uppercase text-sm">Together for every child&apos;s smile.</span>
                            <h1 className="text-3xl md:text-4xl lg:text-5xl font-heading font-bold text-secondary leading-tight">
                                Building bright futures,<br />protecting dreams,<br />inspiring young lives.
                            </h1>
                            <p className="text-muted-foreground text-lg leading-relaxed">
                                We work to ensure every child grows with safety, care, and opportunity. Through education, protection, and love, we nurture their tomorrow.
                            </p>
                            <div className="grid sm:grid-cols-2 gap-8 pt-4">
                                {impactAreas.map((area) => (
                                    <div key={area.title} className="space-y-2">
                                        <h3 className="font-heading font-bold text-secondary text-lg">{area.title}</h3>
                                        <p className="text-muted-foreground text-sm leading-relaxed">{area.description}</p>
                                    </div>
                                ))}
                            </div>
                        </div>
                        <div className="lg:col-span-2 lg:sticky lg:top-28">
                            <DonationFormCard />
                        </div>
                    </div>
                </div>
            </main>
            <Footer />
        </div>
    );
}
