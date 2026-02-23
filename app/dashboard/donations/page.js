import Link from "next/link";
import { getServerSession } from "@/lib/auth";
import { connectDB } from "@/lib/db";
import { Donation } from "@/models/Donation";
import { Button } from "@/components/ui/button";
import { Card, CardContent, CardHeader, CardTitle } from "@/components/ui/card";
import { Badge } from "@/components/ui/badge";
import { Heart, ArrowRight, Receipt } from "lucide-react";

const PAYMENT_LABELS = {
  online: "Online (Card)",
  jazzcash: "JazzCash",
  easypaisa: "EasyPaisa",
  bank_transfer: "Bank Transfer",
};

const STATUS_LABELS = {
  pending: "Pending",
  completed: "Completed",
  failed: "Failed",
  cancelled: "Cancelled",
};

export default async function MyDonationsPage() {
  const session = await getServerSession();
  await connectDB();
  const donations = session?.user?.id
    ? await Donation.find({ userId: session.user.id }).sort({ createdAt: -1 }).lean()
    : [];

  return (
    <div className="space-y-8">
      <div>
        <h1 className="text-3xl md:text-4xl font-heading font-bold text-secondary leading-tight mb-2">
          My Donations
        </h1>
        <p className="text-muted-foreground text-lg">
          Your donation history and receipts.
        </p>
      </div>

      {donations.length === 0 ? (
        <Card className="border-border bg-white overflow-hidden">
          <CardContent className="p-8 md:p-12 text-center">
            <span className="inline-flex items-center justify-center w-16 h-16 rounded-2xl bg-muted text-muted-foreground mb-6">
              <Heart className="w-8 h-8" />
            </span>
            <CardHeader className="p-0">
              <CardTitle className="text-xl mb-2">No donations yet</CardTitle>
            </CardHeader>
            <p className="text-muted-foreground max-w-sm mx-auto mb-8">
              When you make a donation, it will appear here with receipts and impact details.
            </p>
            <Button size="lg" className="rounded-full font-bold bg-primary hover:bg-primary/90 text-white shadow-sm" asChild>
              <Link href="/donate">
                Make your first donation <ArrowRight className="ml-2 h-4 w-4" />
              </Link>
            </Button>
          </CardContent>
        </Card>
      ) : (
        <div className="space-y-4">
          {donations.map((d) => (
            <Card key={String(d._id)} className="border-border bg-white overflow-hidden">
              <CardContent className="p-6">
                <div className="flex flex-wrap items-center justify-between gap-4">
                  <div className="flex items-center gap-3">
                    <span className="inline-flex h-10 w-10 items-center justify-center rounded-lg bg-primary/10 text-primary">
                      <Receipt className="h-5 w-5" />
                    </span>
                    <div>
                      <p className="font-heading font-bold text-secondary">
                        {d.currency === "USD" ? `$${Number(d.amount).toFixed(2)}` : `PKR ${Number(d.amount).toLocaleString()}`}
                      </p>
                      <p className="text-sm text-muted-foreground">
                        {PAYMENT_LABELS[d.paymentMethod] || d.paymentMethod} · {new Date(d.createdAt).toLocaleDateString()}
                      </p>
                    </div>
                  </div>
                  <Badge variant={d.status === "completed" ? "default" : "secondary"}>
                    {STATUS_LABELS[d.status] || d.status}
                  </Badge>
                </div>
                {d.note && (
                  <p className="text-sm text-muted-foreground mt-3 border-t border-border pt-3">{d.note}</p>
                )}
                {d.screenshot && (
                  <a
                    href={d.screenshot}
                    target="_blank"
                    rel="noopener noreferrer"
                    className="text-sm text-primary hover:underline mt-2 inline-block"
                  >
                    View screenshot
                  </a>
                )}
              </CardContent>
            </Card>
          ))}
          <div className="pt-4">
            <Button className="rounded-full font-bold bg-primary hover:bg-primary/90" asChild>
              <Link href="/donate">Donate again <ArrowRight className="ml-2 h-4 w-4" /></Link>
            </Button>
          </div>
        </div>
      )}
    </div>
  );
}
