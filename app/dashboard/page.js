import { getServerSession } from "@/lib/auth";
import Link from "next/link";
import { connectDB } from "@/lib/db";
import { Donation } from "@/models/Donation";
import { Button } from "@/components/ui/button";
import { Card, CardContent, CardHeader, CardTitle } from "@/components/ui/card";
import { ArrowRight, Heart, User, DollarSign, Calendar, TrendingUp } from "lucide-react";

export default async function DashboardPage() {
  const session = await getServerSession();
  let totalAmount = 0;
  let totalCount = 0;
  let yearCount = 0;
  let lastDonationDate = null;

  if (session?.user?.id) {
    await connectDB();
    const donations = await Donation.find({ userId: session.user.id, status: "completed" }).lean();
    const thisYear = new Date().getFullYear();
    totalCount = donations.length;
    yearCount = donations.filter((d) => new Date(d.createdAt).getFullYear() === thisYear).length;
    totalAmount = donations.reduce((sum, d) => sum + Number(d.amount), 0);
    if (donations.length) {
      const sorted = donations.sort((a, b) => new Date(b.createdAt) - new Date(a.createdAt));
      lastDonationDate = sorted[0].createdAt;
    }
  }

  const totalDisplay = totalAmount >= 1 ? (totalAmount % 1 === 0 ? totalAmount.toFixed(0) : totalAmount.toFixed(2)) : "—";
  const lastDisplay = lastDonationDate ? new Date(lastDonationDate).toLocaleDateString() : "—";

  return (
    <div className="space-y-10">
      <div>
        <p className="text-primary font-bold tracking-wider uppercase text-sm mb-1">Your dashboard</p>
        <h1 className="text-3xl md:text-4xl lg:text-5xl font-heading font-bold text-secondary leading-tight mb-3">
          Welcome back{session?.user?.name ? `, ${session.user.name}` : ""}
        </h1>
        <p className="text-muted-foreground text-lg max-w-xl">
          Your impact and donation history in one place.
        </p>
      </div>

      <section>
        <h2 className="text-lg font-heading font-semibold text-secondary mb-4">Analytics</h2>
        <div className="grid gap-4 sm:grid-cols-2 lg:grid-cols-4">
          <Card className="bg-white border-border">
            <CardContent className="p-5">
              <div className="flex items-center gap-3">
                <span className="inline-flex h-10 w-10 items-center justify-center rounded-lg bg-primary/10 text-primary">
                  <DollarSign className="h-5 w-5" />
                </span>
                <div>
                  <p className="text-sm font-medium text-muted-foreground">Total donated</p>
                  <p className="text-xl font-heading font-bold text-secondary">{totalDisplay}</p>
                </div>
              </div>
              <p className="mt-2 text-xs text-muted-foreground">Lifetime (completed)</p>
            </CardContent>
          </Card>
          <Card className="bg-white border-border">
            <CardContent className="p-5">
              <div className="flex items-center gap-3">
                <span className="inline-flex h-10 w-10 items-center justify-center rounded-lg bg-primary/10 text-primary">
                  <Heart className="h-5 w-5" />
                </span>
                <div>
                  <p className="text-sm font-medium text-muted-foreground">Donations</p>
                  <p className="text-xl font-heading font-bold text-secondary">{totalCount || "—"}</p>
                </div>
              </div>
              <p className="mt-2 text-xs text-muted-foreground">Total count</p>
            </CardContent>
          </Card>
          <Card className="bg-white border-border">
            <CardContent className="p-5">
              <div className="flex items-center gap-3">
                <span className="inline-flex h-10 w-10 items-center justify-center rounded-lg bg-primary/10 text-primary">
                  <Calendar className="h-5 w-5" />
                </span>
                <div>
                  <p className="text-sm font-medium text-muted-foreground">This year</p>
                  <p className="text-xl font-heading font-bold text-secondary">{yearCount || "—"}</p>
                </div>
              </div>
              <p className="mt-2 text-xs text-muted-foreground">Current year</p>
            </CardContent>
          </Card>
          <Card className="bg-white border-border">
            <CardContent className="p-5">
              <div className="flex items-center gap-3">
                <span className="inline-flex h-10 w-10 items-center justify-center rounded-lg bg-primary/10 text-primary">
                  <TrendingUp className="h-5 w-5" />
                </span>
                <div>
                  <p className="text-sm font-medium text-muted-foreground">Last donation</p>
                  <p className="text-xl font-heading font-bold text-secondary">{lastDisplay}</p>
                </div>
              </div>
              <p className="mt-2 text-xs text-muted-foreground">Most recent</p>
            </CardContent>
          </Card>
        </div>
      </section>

      <div className="grid gap-6 sm:grid-cols-2">
        <Link href="/dashboard/donations" className="group block">
          <Card className="h-full border-border bg-white p-6 shadow-sm card-hover group-hover:border-primary/20">
            <span className="inline-flex items-center justify-center w-12 h-12 rounded-xl bg-primary/10 text-primary mb-4 transition-colors group-hover:bg-primary/15">
              <Heart className="w-6 h-6" />
            </span>
            <CardHeader className="p-0">
              <CardTitle className="text-lg group-hover:text-primary transition-colors">
                My Donations
              </CardTitle>
            </CardHeader>
            <CardContent className="p-0 pt-2">
              <p className="text-muted-foreground text-sm leading-relaxed">
                View your donation history and receipts.
              </p>
            </CardContent>
          </Card>
        </Link>
        <Link href="/dashboard/settings" className="group block">
          <Card className="h-full border-border bg-white p-6 shadow-sm card-hover group-hover:border-primary/20">
            <span className="inline-flex items-center justify-center w-12 h-12 rounded-xl bg-primary/10 text-primary mb-4 transition-colors group-hover:bg-primary/15">
              <User className="w-6 h-6" />
            </span>
            <CardHeader className="p-0">
              <CardTitle className="text-lg group-hover:text-primary transition-colors">
                Settings
              </CardTitle>
            </CardHeader>
            <CardContent className="p-0 pt-2">
              <p className="text-muted-foreground text-sm leading-relaxed">
                Update your profile and password.
              </p>
            </CardContent>
          </Card>
        </Link>
      </div>

      <div className="pt-4">
        <Button
          size="lg"
          className="rounded-full font-bold bg-primary hover:bg-primary/90 text-white shadow-sm px-8"
          asChild
        >
          <Link href="/donate">
            Donate Now <ArrowRight className="ml-2 h-4 w-4" />
          </Link>
        </Button>
      </div>
    </div>
  );
}
