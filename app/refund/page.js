import { Header } from "@/components/layout/Header";
import { Footer } from "@/components/layout/Footer";

export const metadata = {
  title: "Refund and Returns Policy | Khidmateinsaniyat",
  description: "Refund and returns policy for donations to Khidmateinsaniyat.",
};

export default function RefundPage() {
    return (
        <div className="min-h-screen flex flex-col font-sans">
            <Header />
            <main className="flex-1 pt-20 md:pt-24 py-16 md:py-24 bg-white" id="main">
                <div className="container px-4 md:px-6 mx-auto max-w-3xl">
                    <h1 className="text-4xl font-heading font-bold text-secondary mb-8">Refund and Returns Policy</h1>
                    <p className="text-muted-foreground mb-8">Last updated: February 2025.</p>
                    <div className="prose prose-neutral max-w-none space-y-6 text-muted-foreground">
                        <section>
                            <h2 className="text-xl font-heading font-bold text-secondary mb-2">1. Donations</h2>
                            <p>Donations to Khidmateinsaniyat are generally non-refundable. We use funds to support our programmes and beneficiaries. If you believe a donation was made in error (e.g. duplicate charge, wrong amount), please contact us as soon as possible.</p>
                        </section>
                        <section>
                            <h2 className="text-xl font-heading font-bold text-secondary mb-2">2. Refund Requests</h2>
                            <p>Refund requests are considered on a case-by-case basis for genuine errors or technical issues. Contact us at hello@khidmateinsaniyat.org with your name, date of donation, amount, and reason. We will respond within a reasonable time.</p>
                        </section>
                        <section>
                            <h2 className="text-xl font-heading font-bold text-secondary mb-2">3. No Returns</h2>
                            <p>As we are a charity and do not sell goods, there are no product returns. This policy applies to monetary donations only.</p>
                        </section>
                        <section>
                            <h2 className="text-xl font-heading font-bold text-secondary mb-2">4. Contact</h2>
                            <p>For refund enquiries, contact us at hello@khidmateinsaniyat.org or via our Contact page.</p>
                        </section>
                    </div>
                </div>
            </main>
            <Footer />
        </div>
    );
}
