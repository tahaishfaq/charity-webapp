import { Header } from "@/components/layout/Header";
import { Footer } from "@/components/layout/Footer";
import { Hero } from "@/components/home/Hero";
import { ServicesStrip } from "@/components/home/ServicesStrip";
import { About } from "@/components/home/About";
import { ImpactAndCampaign } from "@/components/home/ImpactAndCampaign";
import { VideoImpactSection } from "@/components/home/VideoImpactSection";
import { Partners } from "@/components/home/Partners";
import { Donation } from "@/components/home/Donation";
import { DonateSection } from "@/components/home/DonateSection";
import { VolunteersSection } from "@/components/home/VolunteersSection";
import { FaqSection } from "@/components/faq/FaqSection";
import { ScrollReveal } from "@/components/shared/ScrollReveal";

export default function Home() {
  return (
    <div className="min-h-screen flex flex-col font-sans">
      <Header />
      <main className="flex-1 pt-20 md:pt-24" id="main">
        <Hero />
        <ScrollReveal>
          <ServicesStrip />
        </ScrollReveal>
        <ScrollReveal>
          <About />
        </ScrollReveal>
        <ScrollReveal>
          <ImpactAndCampaign />
        </ScrollReveal>
        <ScrollReveal animation="fade-in">
          <VideoImpactSection />
        </ScrollReveal>
        <ScrollReveal>
          <Partners />
        </ScrollReveal>
        <ScrollReveal>
          <Donation />
        </ScrollReveal>
        <ScrollReveal animation="fade-in">
          <DonateSection />
        </ScrollReveal>
        <ScrollReveal>
          <VolunteersSection />
        </ScrollReveal>
        <ScrollReveal>
          <FaqSection />
        </ScrollReveal>
      </main>
      <Footer />
    </div>
  );
}
