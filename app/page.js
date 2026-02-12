import { Header } from "@/components/layout/Header";
import { Footer } from "@/components/layout/Footer";
import { Hero } from "@/components/home/Hero";
import { ServicesStrip } from "@/components/home/ServicesStrip";
import { About } from "@/components/home/About";
import { Partners } from "@/components/home/Partners";
import { Donation } from "@/components/home/Donation";
import { CtaBanner } from "@/components/home/CtaBanner";

export default function Home() {
  return (
    <div className="min-h-screen flex flex-col font-sans">
      <Header />
      <main className="flex-1">
        <Hero />
        <ServicesStrip />
        <About />
        <Partners />
        <Donation />
        <CtaBanner />
      </main>
      <Footer />
    </div>
  );
}
