import Link from "next/link";
import Image from "next/image";
import { Header } from "@/components/layout/Header";
import { Footer } from "@/components/layout/Footer";
import { Button } from "@/components/ui/button";
import { ArrowRight, Play } from "lucide-react";

export const metadata = {
  title: "About Us | Khidmateinsaniyat",
  description: "Building impact that reaches everyone. Learn about our mission and how we help children and families.",
};

export default function AboutPage() {
  return (
    <div className="min-h-screen flex flex-col font-sans">
      <Header />
      <main className="flex-1" id="main">

        {/* Section 1: Hero / Introduction */}
        <section className="py-16 md:py-24 bg-white">
          <div className="container px-4 md:px-6 mx-auto">
            <div className="grid lg:grid-cols-2 gap-12 lg:gap-16 items-center">
              <div className="space-y-6 max-w-xl">
                <h1 className="text-4xl md:text-5xl lg:text-6xl font-heading font-bold text-secondary leading-tight">
                  Building impact that reaches everyone
                </h1>
                <p className="text-muted-foreground text-lg leading-relaxed">
                  We work with communities worldwide to deliver hope, education, and essential support. Every action we take is designed to create lasting change for children and families in need.
                </p>
                <div className="flex items-center gap-4">
                  <div className="w-14 h-14 rounded-full overflow-hidden border-2 border-primary/20 shrink-0 bg-muted">
                    <Image
                      src="https://images.unsplash.com/photo-1494790108377-be9c29b29330?q=80&w=200&auto=format&fit=crop"
                      alt="Fariha R"
                      width={56}
                      height={56}
                      className="w-full h-full object-cover"
                    />
                  </div>
                  <div>
                    <p className="font-bold text-secondary">Fariha R</p>
                    <p className="text-sm text-muted-foreground">Founder</p>
                  </div>
                </div>
              </div>
              <div className="space-y-6">
                <p className="text-4xl md:text-5xl font-heading font-bold text-secondary">
                  900K People empowered in 2023
                </p>
                <div className="grid grid-cols-2 gap-4">
                  <div className="rounded-2xl overflow-hidden aspect-3/4 bg-muted">
                    <Image
                      src="https://images.unsplash.com/photo-1544367567-0f2fcb009e0b?q=80&w=800&auto=format&fit=crop"
                      alt="Community and wellness"
                      width={400}
                      height={533}
                      className="w-full h-full object-cover"
                    />
                  </div>
                  <div className="rounded-2xl overflow-hidden aspect-3/4 bg-muted">
                    <Image
                      src="https://images.unsplash.com/photo-1604881991720-f91add269bed?q=80&w=800&auto=format&fit=crop"
                      alt="Community support"
                      width={400}
                      height={533}
                      className="w-full h-full object-cover"
                    />
                  </div>
                </div>
              </div>
            </div>
          </div>
        </section>

        {/* Section 2: Our Mission */}
        <section className="py-16 md:py-24 bg-white border-t border-border">
          <div className="container px-4 md:px-6 mx-auto">
            <div className="grid lg:grid-cols-2 gap-12 lg:gap-24 items-center">
              <h2 className="text-4xl md:text-5xl font-heading font-bold text-secondary leading-tight">
                Our Mission is to Help Earth Breathe Again
              </h2>
              <div className="space-y-6">
                <p className="text-muted-foreground text-lg leading-relaxed">
                  Through community projects, emergency aid, and long-term support, we aim to restore hope where it&apos;s needed most. We stand beside the forgotten and underserved, working hand in hand to create a healthier, more sustainable future for all.
                </p>
                <Button variant="outline" size="lg" className="rounded-lg border-2 font-bold" asChild>
                  <Link href="/about#mission">
                    Read more <ArrowRight className="ml-2 h-4 w-4" />
                  </Link>
                </Button>
              </div>
            </div>
          </div>
        </section>

        {/* Section 3: Impact Statistics */}
        <section className="py-16 md:py-24 bg-muted/50">
          <div className="container px-4 md:px-6 mx-auto">
            <div className="grid md:grid-cols-3 gap-12 text-center mb-16">
              <div>
                <p className="text-4xl md:text-5xl font-heading font-bold text-secondary mb-2">1M+</p>
                <p className="text-muted-foreground font-medium">Children and families reached</p>
              </div>
              <div>
                <p className="text-4xl md:text-5xl font-heading font-bold text-secondary mb-2">40M+</p>
                <p className="text-muted-foreground font-medium">meals and essentials distributed</p>
              </div>
              <div>
                <p className="text-4xl md:text-5xl font-heading font-bold text-secondary mb-2">900+</p>
                <p className="text-muted-foreground font-medium">projects have been launched</p>
              </div>
            </div>
            <div className="rounded-2xl overflow-hidden aspect-video md:aspect-21/9 bg-muted">
              <Image
                src="https://images.unsplash.com/photo-1488521787991-ed7bbaae773c?q=80&w=2070&auto=format&fit=crop"
                alt="Community impact"
                width={1200}
                height={600}
                className="w-full h-full object-cover"
              />
            </div>
          </div>
        </section>

        {/* Section 4: Video / Story */}
        <section className="relative py-0">
          <div className="relative aspect-video md:aspect-21/9 w-full">
            <Image
              src="https://images.unsplash.com/photo-1604881991720-f91add269bed?q=80&w=2070&auto=format&fit=crop"
              alt="Volunteers at work"
              fill
              className="object-cover"
            />
            <div className="absolute inset-0 bg-black/50 flex items-center justify-center">
              <Link
                href="/contact"
                className="flex flex-col items-center gap-4 text-white hover:text-white/90 transition-colors group"
              >
                <span className="w-16 h-16 rounded-full bg-white/20 flex items-center justify-center group-hover:bg-white/30 transition-colors">
                  <Play className="w-8 h-8 ml-1" fill="currentColor" />
                </span>
                <span className="text-xl md:text-2xl font-heading font-bold">
                  Watch Khidmateinsaniyat&apos;s story unfold.
                </span>
              </Link>
            </div>
          </div>
        </section>

        {/* Section 5: Together We Build a Greener Tomorrow */}
        <section className="py-16 md:py-24 bg-white" id="mission">
          <div className="container px-4 md:px-6 mx-auto">
            <div className="grid lg:grid-cols-2 gap-12 lg:gap-24 items-start mb-16">
              <h2 className="text-4xl md:text-5xl font-heading font-bold text-secondary leading-tight">
                Together We Build a Greener Tomorrow
              </h2>
              <div className="space-y-6">
                <p className="text-muted-foreground text-lg leading-relaxed">
                  From planting trees to supporting sustainable livelihoods, we believe in actions that protect our planet and empower communities. Join us in creating a future where every child can thrive in a healthy, safe environment.
                </p>
                <Button variant="outline" size="lg" className="rounded-lg border-2 font-bold" asChild>
                  <Link href="#mission">
                    Read more <ArrowRight className="ml-2 h-4 w-4" />
                  </Link>
                </Button>
              </div>
            </div>
            <div className="grid grid-cols-1 md:grid-cols-[1fr_1.4fr_1fr] gap-4 md:gap-6 items-end">
              <div className="rounded-2xl overflow-hidden aspect-3/4 bg-muted">
                <Image
                  src="https://images.unsplash.com/photo-1507003211169-0a1dd7228f2d?q=80&w=800&auto=format&fit=crop"
                  alt="Community reaching forward"
                  width={400}
                  height={533}
                  className="w-full h-full object-cover"
                />
              </div>
              <div className="rounded-2xl overflow-hidden aspect-4/5 bg-muted">
                <Image
                  src="https://images.unsplash.com/photo-1604881991720-f91add269bed?q=80&w=800&auto=format&fit=crop"
                  alt="Volunteers packing food"
                  width={500}
                  height={625}
                  className="w-full h-full object-cover"
                />
              </div>
              <div className="rounded-2xl overflow-hidden aspect-3/4 bg-muted">
                <Image
                  src="https://images.unsplash.com/photo-1529156069898-49953e39b3ac?q=80&w=800&auto=format&fit=crop"
                  alt="Team together"
                  width={400}
                  height={533}
                  className="w-full h-full object-cover"
                />
              </div>
            </div>
          </div>
        </section>

        {/* Section 6: Additional Text */}
        <section className="py-16 md:py-24 bg-muted/30 border-t border-border">
          <div className="container px-4 md:px-6 mx-auto max-w-3xl">
            <p className="text-muted-foreground leading-relaxed text-center mb-8">
              We partner with local teams to reach those in need. Together, we share vital resources and help build futures filled with hope, care, dignity, and lasting positive change. Our work spans emergency relief, education, healthcare, and sustainable development.
            </p>
            <p className="text-muted-foreground leading-relaxed text-center">
              Every contribution makes a difference – from building schools and providing food aid, to ensuring access to clean water and healthcare. With your support, we can continue to empower communities and protect the most vulnerable.
            </p>
          </div>
        </section>

      </main>
      <Footer />
    </div>
  );
}
