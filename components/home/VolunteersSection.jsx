import Link from "next/link";
import Image from "next/image";
import { Button } from "@/components/ui/button";
import { ArrowRight } from "lucide-react";

const volunteers = [
  {
    name: "Emma Blake",
    role: "Founder & CEO",
    image:
      "https://images.unsplash.com/photo-1573496359142-b8d87734a5a2?q=80&w=400&auto=format&fit=crop",
    alt: "Emma Blake",
  },
  {
    name: "Lily Carter",
    role: "Donation Coordinator",
    image:
      "https://images.unsplash.com/photo-1580489944761-15a19d654956?q=80&w=400&auto=format&fit=crop",
    alt: "Lily Carter",
  },
  {
    name: "Jake Thompson",
    role: "Community Outreach Lead",
    image:
      "https://images.unsplash.com/photo-1472099645785-5658abf4ff4e?q=80&w=400&auto=format&fit=crop",
    alt: "Jake Thompson",
  },
  {
    name: "Sara Mills",
    role: "Fundraising Coordinator",
    image:
      "https://images.unsplash.com/photo-1438761681033-6461ffad8d80?q=80&w=400&auto=format&fit=crop",
    alt: "Sara Mills",
  },
];

export function VolunteersSection() {
  return (
    <section id="volunteers" className="py-10 lg:py-18 bg-white">
      <div className="container px-4 md:px-6 mx-auto space-y-12">
        <div className="grid lg:grid-cols-2 gap-10 lg:gap-16 items-end ">
          <div className="space-y-3">
            <h2 className="text-3xl md:text-4xl lg:text-5xl font-heading font-bold text-secondary leading-tight">
              Our Volunteers, Our True Heroes.
            </h2>
            <p className="text-muted-foreground text-lg">
              Every step they take sparks hope, bringing light to communities in
              need.
            </p>
          </div>
        </div>
        <div className="grid sm:grid-cols-2 lg:grid-cols-4 gap-8">
          {volunteers.map((volunteer) => (
            <div key={volunteer.name} className="group">
              <div className="rounded-2xl overflow-hidden aspect-square bg-muted mb-4">
                <Image
                  src={volunteer.image}
                  alt={volunteer.alt}
                  width={400}
                  height={400}
                  className="w-full h-full object-cover group-hover:scale-105 transition-transform duration-300"
                />
              </div>
              <h3 className="font-heading font-bold text-secondary text-lg">
                {volunteer.name}
              </h3>
              <p className="text-muted-foreground text-sm">{volunteer.role}</p>
            </div>
          ))}
        </div>

        <div className="flex justify-end items-start">
          <div className="space-y-6">
            <p className="text-lg text-muted-foreground leading-relaxed max-w-xl">
              Our volunteers are the heart of our mission. With compassion and
              dedication, they reach children and families. Their efforts turn
              dreams into reality and show that together, kindness transforms
              lives.
            </p>
            <Button
              size="xl"
              className="rounded-full font-bold bg-primary hover:bg-primary/90 text-white text-sm shadow-sm"
              asChild
            >
              <Link href="/#volunteers">
                View Volunteers <ArrowRight className="ml-2 h-4 w-4" />
              </Link>
            </Button>
          </div>
        </div>
      </div>
    </section>
  );
}
