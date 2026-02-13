import { Heart, HandHeart, Users } from "lucide-react";

const services = [
    {
        icon: <HandHeart className="w-10 h-10 text-primary" />,
        title: "Supporting hands that heal",
        description: "We offer care and comfort where it's needed most — through kindness, unity, and action."
    },
    {
        icon: <Heart className="w-10 h-10 text-primary" />,
        title: "Give with heart, create change",
        description: "Every donation strengthens lives, and brings hope to struggling communities."
    },
    {
        icon: <Users className="w-10 h-10 text-primary" />,
        title: "Safe spaces for all",
        description: "We build safe and welcoming places for those in need - dignity and care come first."
    }
];

export function ServicesStrip() {
    return (
        <section className="py-10 lg:py-18 bg-white">
            <div className="container px-4 md:px-6 mx-auto">
                <div className="grid gap-10 md:grid-cols-3">
                    {services.map((service, index) => (
                        <div key={index} className="flex gap-4 items-start">
                            <div className="shrink-0">
                                {service.icon}
                            </div>
                            <div className="space-y-2">
                                <h3 className="font-heading font-bold text-lg md:text-xl text-secondary">
                                    {service.title}
                                </h3>
                                <p className="text-muted-foreground text-sm leading-relaxed">
                                    {service.description}
                                </p>
                            </div>
                        </div>
                    ))}
                </div>
                <div className="h-px w-full bg-border mt-12 lg:mt-16"></div>
            </div>
        </section>
    );
}
