export function Partners() {
    return (
        <section className="py-10 lg:py-18 border-t border-border bg-white">
            <div className="container px-4 md:px-6 mx-auto text-center">
                <p className="text-muted-foreground font-medium mb-10">
                    Trusted by over 2 million people and supported by leading brands nationwide.
                </p>

                <div className="flex flex-wrap justify-center items-center gap-12 md:gap-16 opacity-60 grayscale hover:grayscale-0 transition-all duration-300">
                    {/* Placeholder Logos using text for now, in production replace with SVGs/Images */}
                    <span className="text-2xl font-bold text-secondary">BigGive</span>
                    <span className="text-2xl font-bold text-secondary">donr</span>
                    <span className="text-2xl font-bold text-secondary flex items-center gap-1">
                        gofundme <span className="text-yellow-400">☀</span>
                    </span>
                    <span className="text-2xl font-bold text-secondary">JustGiving</span>
                    <span className="text-2xl font-bold text-secondary">enthuse</span>
                    <span className="text-2xl font-bold text-secondary flex items-center gap-1">
                        <span className="text-primary">♣</span> National Trust
                    </span>
                </div>
            </div>
        </section>
    );
}
