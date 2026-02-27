import { Header } from "@/components/layout/Header";
import { Footer } from "@/components/layout/Footer";

export const metadata = {
  title: "Terms & Conditions | Khidmateinsaniyat",
  description: "Terms and Conditions for using Khidmateinsaniyat website and services.",
};

export default function TermsPage() {
    return (
        <div className="min-h-screen flex flex-col font-sans">
            <Header />
            <main className="flex-1 pt-20 md:pt-24 py-16 md:py-24 bg-white" id="main">
                <div className="container px-4 md:px-6 mx-auto max-w-3xl">
                    <h1 className="text-4xl font-heading font-bold text-secondary mb-8">Terms & Conditions</h1>
                    <p className="text-muted-foreground mb-8">Last updated: February 2025.</p>
                    <div className="prose prose-neutral max-w-none space-y-6 text-muted-foreground">
                        <section>
                            <h2 className="text-xl font-heading font-bold text-secondary mb-2">1. Acceptance of Terms</h2>
                            <p>By using this website, you agree to these terms. If you do not agree, please do not use our site.</p>
                        </section>
                        <section>
                            <h2 className="text-xl font-heading font-bold text-secondary mb-2">2. Use of the Website</h2>
                            <p>You may use our website for lawful purposes only. You must not use it to harm others, distribute malware, or attempt to gain unauthorised access to our systems.</p>
                        </section>
                        <section>
                            <h2 className="text-xl font-heading font-bold text-secondary mb-2">3. Donations</h2>
                            <p>Donations made through our site are subject to our Donation Policy. By donating, you confirm that you are authorised to use the payment method and that details provided are accurate.</p>
                        </section>
                        <section>
                            <h2 className="text-xl font-heading font-bold text-secondary mb-2">4. Intellectual Property</h2>
                            <p>Content on this site (text, images, logos) is owned by Khidmateinsaniyat or used with permission. You may not copy or reuse it without our consent.</p>
                        </section>
                        <section>
                            <h2 className="text-xl font-heading font-bold text-secondary mb-2">5. Contact</h2>
                            <p>For questions about these terms, contact us at hello@khidmateinsaniyat.org or via our Contact page.</p>
                        </section>
                    </div>
                </div>
            </main>
            <Footer />
        </div>
    );
}
