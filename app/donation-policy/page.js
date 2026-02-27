import { Header } from "@/components/layout/Header";
import { Footer } from "@/components/layout/Footer";

export const metadata = {
  title: "Donation Policy | Khidmateinsaniyat",
  description: "How Khidmateinsaniyat uses donations and our commitment to transparency.",
};

export default function DonationPolicyPage() {
    return (
        <div className="min-h-screen flex flex-col font-sans">
            <Header />
            <main className="flex-1 pt-20 md:pt-24 py-16 md:py-24 bg-white" id="main">
                <div className="container px-4 md:px-6 mx-auto max-w-3xl">
                    <h1 className="text-4xl font-heading font-bold text-secondary mb-8">Donation Policy</h1>
                    <p className="text-muted-foreground mb-8">Last updated: February 2025.</p>
                    <div className="prose prose-neutral max-w-none space-y-6 text-muted-foreground">
                        <section>
                            <h2 className="text-xl font-heading font-bold text-secondary mb-2">1. Use of Donations</h2>
                            <p>Donations support our mission to help children and families in need. Funds are used for programmes in education, health and care, emergency aid, and community support. We may allocate donations to specific campaigns when you choose one, or to our general fund when no campaign is selected.</p>
                        </section>
                        <section>
                            <h2 className="text-xl font-heading font-bold text-secondary mb-2">2. Transparency</h2>
                            <p>We are committed to using donations responsibly. A portion may go towards operational and administrative costs necessary to deliver our programmes. We publish impact reports where possible to show how funds are used.</p>
                        </section>
                        <section>
                            <h2 className="text-xl font-heading font-bold text-secondary mb-2">3. Refunds</h2>
                            <p>Donations are generally non-refundable. For exceptional cases (e.g. duplicate charge, error), see our Refund and Returns Policy.</p>
                        </section>
                        <section>
                            <h2 className="text-xl font-heading font-bold text-secondary mb-2">4. Receipts</h2>
                            <p>We provide confirmation and receipts for donations where requested or as required. Contact us if you need a duplicate or have not received one.</p>
                        </section>
                        <section>
                            <h2 className="text-xl font-heading font-bold text-secondary mb-2">5. Contact</h2>
                            <p>For questions about our donation policy, contact us at hello@khidmateinsaniyat.org or via our Contact page.</p>
                        </section>
                    </div>
                </div>
            </main>
            <Footer />
        </div>
    );
}
