import Image from "next/image";
import { Header } from "@/components/layout/Header";
import { Footer } from "@/components/layout/Footer";
import { ContactForm } from "@/components/contact/ContactForm";
import { MapPin, Phone, Mail } from "lucide-react";

export const metadata = {
  title: "Contact Us | Khidmateinsaniyat",
  description: "Get in touch with Khidmateinsaniyat. We'd love to hear from you.",
};

const contactOffices = [
  {
    country: "United Kingdom",
    address: "30 Eastbourne Terrace, Paddington, London W2 2LA, United Kingdom",
    phone: "+44 20 7946 0958",
    email: "hello@khidmateinsaniyat.org",
  },
  {
    country: "United States",
    address: "245 West 29th Street, 23rd Avenue, New York, NY 10001",
    phone: "+1 (212) 555-8746",
    email: "hello.us@khidmateinsaniyat.org",
  },
];

export default function ContactPage() {
  return (
    <div className="min-h-screen flex flex-col font-sans">
      <Header />
      <main className="flex-1 pt-20 md:pt-24 py-16 md:py-24 bg-[#F3F5F7]" id="main">
        <div className="container px-4 md:px-6 mx-auto">
          <div className="grid lg:grid-cols-2 gap-12 lg:gap-16 items-start">

            {/* Left column: content + image + contact info */}
            <div className="space-y-8">
              <div>
                <h1 className="text-4xl md:text-5xl font-heading font-bold text-secondary leading-tight mb-4">
                  Together we create brighter paths. Always.
                </h1>
                <p className="text-muted-foreground text-lg leading-relaxed">
                  Working hand in hand with communities, we aim to deliver hope, education, and essential support where it&apos;s needed most.
                </p>
              </div>

              <div className="relative rounded-2xl overflow-hidden shadow-lg aspect-video">
                <Image
                  src="https://images.unsplash.com/photo-1604881991720-f91add269bed?q=80&w=2070&auto=format&fit=crop"
                  alt="Volunteers packing food donations"
                  fill
                  className="object-cover"
                  sizes="(max-width: 1024px) 100vw, 50vw"
                  loading="lazy"
                />
              </div>
              <p className="text-muted-foreground leading-relaxed">
                Every contribution makes a difference – from building schools and providing food aid, to ensuring access to clean water and healthcare.
              </p>

              <div className="space-y-8 pt-4">
                {contactOffices.map((office) => (
                  <div key={office.country}>
                    <h3 className="font-heading font-bold text-secondary text-lg mb-4">{office.country}</h3>
                    <ul className="space-y-3 text-muted-foreground">
                      <li className="flex gap-3">
                        <MapPin className="w-5 h-5 text-primary shrink-0 mt-0.5" />
                        <span>{office.address}</span>
                      </li>
                      <li className="flex gap-3">
                        <Phone className="w-5 h-5 text-primary shrink-0 mt-0.5" />
                        <a href={`tel:${office.phone.replace(/[\s()]/g, "")}`} className="hover:text-primary transition-colors">
                          {office.phone}
                        </a>
                      </li>
                      <li className="flex gap-3">
                        <Mail className="w-5 h-5 text-primary shrink-0 mt-0.5" />
                        <a href={`mailto:${office.email}`} className="hover:text-primary transition-colors">
                          {office.email}
                        </a>
                      </li>
                    </ul>
                  </div>
                ))}
              </div>
            </div>

            {/* Right column: mission + form */}
            <div className="space-y-6 lg:sticky lg:top-28">
              <p className="text-muted-foreground text-lg leading-relaxed">
                Our mission is to bring lasting change and empower future generations through collective action, unity, and hope for all communities worldwide.
              </p>
              <ContactForm />
            </div>
          </div>
        </div>
      </main>
      <Footer />
    </div>
  );
}
