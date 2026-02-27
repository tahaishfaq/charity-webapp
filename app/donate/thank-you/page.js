import Link from "next/link";
import { Header } from "@/components/layout/Header";
import { Footer } from "@/components/layout/Footer";
import { Button } from "@/components/ui/button";
import { CheckCircle } from "lucide-react";
import { recordStripeDonation } from "@/app/donate/actions";

export const metadata = {
  title: "Thank You | Khidmateinsaniyat",
  description: "Thank you for your donation to Khidmateinsaniyat.",
};

export default async function ThankYouPage({ searchParams }) {
  const params = typeof searchParams?.then === "function" ? await searchParams : searchParams ?? {};
  const amount = params.amount;
  const campaign = params.campaign;
  const sessionId = params.session_id;
  if (sessionId) await recordStripeDonation(sessionId);

  return (
    <div className="min-h-screen flex flex-col font-sans">
      <Header />
      <main className="flex-1 pt-20 md:pt-24 py-16 md:py-24 bg-white" id="main">
        <div className="container px-4 md:px-6 mx-auto max-w-xl text-center">
          <CheckCircle className="w-16 h-16 text-green-600 mx-auto mb-6" aria-hidden />
          <h1 className="text-3xl md:text-4xl font-heading font-bold text-secondary mb-4">
            Thank you for your donation
          </h1>
          <p className="text-muted-foreground text-lg mb-2">
            Your support helps us continue our work for children and families in need.
          </p>
          {amount && (
            <p className="text-muted-foreground mb-2">
              Donation amount: <span className="font-semibold text-secondary">${amount}</span>
            </p>
          )}
          <p className="text-sm text-muted-foreground mb-8">
            A confirmation receipt will be sent to your email shortly.
          </p>
          <div className="flex flex-col sm:flex-row gap-4 justify-center">
            <Button asChild size="lg" className="rounded-lg font-bold">
              <Link href="/">Back to home</Link>
            </Button>
            <Button asChild variant="outline" size="lg" className="rounded-lg font-bold">
              <Link href={campaign ? `/donations/${campaign}` : "/donations"}>
                {campaign ? "View campaign" : "View all campaigns"}
              </Link>
            </Button>
          </div>
        </div>
      </main>
      <Footer />
    </div>
  );
}
