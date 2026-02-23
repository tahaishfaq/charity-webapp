import { connectDB } from "@/lib/db";
import { Donation } from "@/models/Donation";
import { Badge } from "@/components/ui/badge";
import { Card, CardContent } from "@/components/ui/card";
import { DonationStatusActions } from "./DonationStatusActions";

const PAYMENT_LABELS = {
  online: "Online (Card)",
  jazzcash: "JazzCash",
  easypaisa: "EasyPaisa",
  bank_transfer: "Bank Transfer",
};

export default async function AdminDonationsPage({ searchParams }) {
  const sp = typeof searchParams?.then === "function" ? await searchParams : searchParams ?? {};
  await connectDB();
  const donations = await Donation.find()
    .sort({ createdAt: -1 })
    .limit(200)
    .populate("userId", "name email")
    .lean();

  const serialized = donations.map((d) => ({
    ...d,
    _id: String(d._id),
    userId: d.userId ? { name: d.userId.name, email: d.userId.email } : null,
    createdAt: d.createdAt?.toISOString?.() ?? d.createdAt,
    updatedAt: d.updatedAt?.toISOString?.() ?? d.updatedAt,
  }));

  const q = (sp?.q ?? "").trim().toLowerCase();
  const filtered = q
    ? serialized.filter((d) => {
        const name = (d.userId?.name || d.donorName || "").toLowerCase();
        const email = (d.userId?.email || d.donorEmail || "").toLowerCase();
        const amountStr = String(d.amount);
        const note = (d.note || "").toLowerCase();
        return name.includes(q) || email.includes(q) || amountStr.includes(q) || note.includes(q);
      })
    : serialized;

  return (
    <div className="space-y-8">
      <div>
        <p className="text-muted-foreground">
          View and manage all donation records. Use the search in the header to filter.
        </p>
      </div>

      {filtered.length === 0 ? (
        <Card className="border-border bg-white">
          <CardContent className="p-8 md:p-12 text-center">
            <p className="text-muted-foreground">No donations yet.</p>
          </CardContent>
        </Card>
      ) : (
        <div className="space-y-4">
          {filtered.map((d) => (
            <Card key={d._id} className="border-border bg-white overflow-hidden">
              <CardContent className="p-6">
                <div className="flex flex-wrap items-start justify-between gap-4">
                  <div className="min-w-0 flex-1">
                    <p className="font-heading font-bold text-secondary text-lg">
                      {d.currency === "USD" ? `$${Number(d.amount).toFixed(2)}` : `PKR ${Number(d.amount).toLocaleString()}`}
                    </p>
                    <p className="text-sm text-muted-foreground">
                      {PAYMENT_LABELS[d.paymentMethod] || d.paymentMethod} · {new Date(d.createdAt).toLocaleString()}
                    </p>
                    {(d.donorEmail || d.donorName || d.userId) && (
                      <p className="text-sm text-muted-foreground mt-1">
                        {d.userId?.name || d.donorName || "—"}{" "}
                        {d.userId?.email || d.donorEmail ? `(${d.userId?.email || d.donorEmail})` : ""}
                      </p>
                    )}
                    {d.note && (
                      <p className="text-sm text-muted-foreground mt-2 border-t border-border pt-2">{d.note}</p>
                    )}
                    {d.adminNote && (
                      <p className="text-sm text-primary mt-1">Admin: {d.adminNote}</p>
                    )}
                    {d.screenshot && (
                      <a href={d.screenshot} target="_blank" rel="noopener noreferrer" className="text-sm text-primary hover:underline mt-1 inline-block">
                        View screenshot
                      </a>
                    )}
                  </div>
                  <DonationStatusActions donationId={d._id} currentStatus={d.status} />
                </div>
              </CardContent>
            </Card>
          ))}
        </div>
      )}
    </div>
  );
}
