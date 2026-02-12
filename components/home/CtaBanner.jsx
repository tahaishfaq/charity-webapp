import { Button } from "@/components/ui/button";

export function CtaBanner() {
    return (
        <section className="py-24 bg-primary text-white text-center">
            <div className="container px-4 mx-auto space-y-8">
                <h3 className="text-xl md:text-2xl font-bold tracking-wide uppercase opacity-90">
                    Become a Volunteer
                </h3>
                <h2 className="text-4xl md:text-6xl font-heading font-bold max-w-4xl mx-auto leading-tight">
                    Join your hand with us for <br className="hidden md:block" /> a better life and future
                </h2>
                <div className="pt-4">
                    <Button size="lg" variant="secondary" className="rounded-full px-10 h-14 text-lg font-bold bg-white text-primary hover:bg-white/90 border-0">
                        Contact With Us
                    </Button>
                </div>
            </div>
        </section>
    );
}
