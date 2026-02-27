import { Header } from "@/components/layout/Header";
import { Footer } from "@/components/layout/Footer";

export const metadata = {
  title: "Cookie Policy | Khidmateinsaniyat",
  description: "Cookie Policy for Khidmateinsaniyat. How we use cookies on our website.",
};

export default function CookiesPage() {
    return (
        <div className="min-h-screen flex flex-col font-sans">
            <Header />
            <main className="flex-1 pt-20 md:pt-24 py-16 md:py-24 bg-white" id="main">
                <div className="container px-4 md:px-6 mx-auto max-w-3xl">
                    <h1 className="text-4xl font-heading font-bold text-secondary mb-8">Cookie Policy</h1>
                    <p className="text-muted-foreground mb-8">Last updated: February 2025.</p>
                    <div className="prose prose-neutral max-w-none space-y-6 text-muted-foreground">
                        <section>
                            <h2 className="text-xl font-heading font-bold text-secondary mb-2">1. What Are Cookies</h2>
                            <p>Cookies are small text files stored on your device when you visit a website. They help the site remember your preferences and improve your experience.</p>
                        </section>
                        <section>
                            <h2 className="text-xl font-heading font-bold text-secondary mb-2">2. How We Use Cookies</h2>
                            <p>We may use essential cookies for site functionality (e.g. remembering that you closed the top banner). We may also use analytics cookies to understand how visitors use our site, in an anonymised way.</p>
                        </section>
                        <section>
                            <h2 className="text-xl font-heading font-bold text-secondary mb-2">3. Managing Cookies</h2>
                            <p>You can control or delete cookies through your browser settings. Note that disabling some cookies may affect how the site works.</p>
                        </section>
                        <section>
                            <h2 className="text-xl font-heading font-bold text-secondary mb-2">4. Contact</h2>
                            <p>For questions about our use of cookies, contact us at hello@khidmateinsaniyat.org or via our Contact page.</p>
                        </section>
                    </div>
                </div>
            </main>
            <Footer />
        </div>
    );
}
