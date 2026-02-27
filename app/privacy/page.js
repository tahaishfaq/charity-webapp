import { Header } from "@/components/layout/Header";
import { Footer } from "@/components/layout/Footer";

export const metadata = {
  title: "Privacy Policy | Khidmateinsaniyat",
  description: "Privacy Policy for Khidmateinsaniyat. How we collect, use, and protect your data.",
};

export default function PrivacyPage() {
    return (
        <div className="min-h-screen flex flex-col font-sans">
            <Header />
            <main className="flex-1 pt-20 md:pt-24 py-16 md:py-24 bg-white" id="main">
                <div className="container px-4 md:px-6 mx-auto max-w-3xl">
                    <h1 className="text-4xl font-heading font-bold text-secondary mb-8">Privacy Policy</h1>
                    <p className="text-muted-foreground mb-8">Last updated: February 2025.</p>
                    <div className="prose prose-neutral max-w-none space-y-6 text-muted-foreground">
                        <section>
                            <h2 className="text-xl font-heading font-bold text-secondary mb-2">1. Information We Collect</h2>
                            <p>We collect information you provide when you contact us, make a donation, or subscribe to our newsletter. This may include your name, email address, phone number, and any message you send. We do not sell your personal information.</p>
                        </section>
                        <section>
                            <h2 className="text-xl font-heading font-bold text-secondary mb-2">2. How We Use Your Information</h2>
                            <p>We use your information to respond to enquiries, process donations, send receipts where applicable, and communicate about our work. We may use anonymised data for reporting and improving our services.</p>
                        </section>
                        <section>
                            <h2 className="text-xl font-heading font-bold text-secondary mb-2">3. Data Security</h2>
                            <p>We take reasonable steps to protect your data using secure connections and storage. Payment details are processed by our payment provider and are not stored on our servers.</p>
                        </section>
                        <section>
                            <h2 className="text-xl font-heading font-bold text-secondary mb-2">4. Cookies</h2>
                            <p>We may use cookies and similar technologies for essential site function and analytics. See our Cookie Policy for details.</p>
                        </section>
                        <section>
                            <h2 className="text-xl font-heading font-bold text-secondary mb-2">5. Contact</h2>
                            <p>For privacy-related questions, contact us at hello@khidmateinsaniyat.org or via our Contact page.</p>
                        </section>
                    </div>
                </div>
            </main>
            <Footer />
        </div>
    );
}
