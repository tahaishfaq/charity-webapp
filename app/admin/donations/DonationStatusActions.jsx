"use client";

import { useState } from "react";
import { Button } from "@/components/ui/button";
import { Badge } from "@/components/ui/badge";
import { Input } from "@/components/ui/input";
import { Check, X, Loader2 } from "lucide-react";
import { toast } from "sonner";

const STATUS_LABELS = { pending: "Pending", completed: "Completed", failed: "Failed", cancelled: "Cancelled" };
const STATUS_VARIANT = { pending: "secondary", completed: "default", failed: "destructive", cancelled: "outline" };

export function DonationStatusActions({ donationId, currentStatus }) {
  const [status, setStatus] = useState(currentStatus);
  const [loading, setLoading] = useState(false);
  const [showNote, setShowNote] = useState(false);
  const [adminNote, setAdminNote] = useState("");

  async function updateStatus(newStatus) {
    setLoading(true);
    try {
      const res = await fetch(`/api/donations/${donationId}`, {
        method: "PATCH",
        headers: { "Content-Type": "application/json" },
        body: JSON.stringify({ status: newStatus, adminNote: adminNote || undefined }),
      });
      if (res.ok) {
        setStatus(newStatus);
        setShowNote(false);
        setAdminNote("");
        toast.success(`Donation ${newStatus === "completed" ? "approved" : "rejected"}.`);
      } else {
        toast.error("Failed to update donation.");
      }
    } finally {
      setLoading(false);
    }
  }

  return (
    <div className="flex flex-col items-end gap-2 shrink-0">
      <Badge variant={STATUS_VARIANT[status] || "secondary"}>
        {STATUS_LABELS[status] || status}
      </Badge>
      {status === "pending" && (
        <>
          {!showNote ? (
            <div className="flex gap-1.5">
              <Button size="xs" onClick={() => updateStatus("completed")} disabled={loading} className="bg-green-600 hover:bg-green-700 text-white">
                {loading ? <Loader2 className="w-3 h-3 animate-spin" /> : <><Check className="w-3 h-3" /> Approve</>}
              </Button>
              <Button size="xs" variant="destructive" onClick={() => setShowNote(true)} disabled={loading}>
                <X className="w-3 h-3" /> Reject
              </Button>
            </div>
          ) : (
            <div className="flex flex-col gap-1.5 w-48">
              <Input
                placeholder="Reason (optional)"
                value={adminNote}
                onChange={(e) => setAdminNote(e.target.value)}
                className="text-xs h-7"
              />
              <div className="flex gap-1.5">
                <Button size="xs" variant="destructive" onClick={() => updateStatus("failed")} disabled={loading} className="flex-1">
                  {loading ? <Loader2 className="w-3 h-3 animate-spin" /> : "Confirm reject"}
                </Button>
                <Button size="xs" variant="outline" onClick={() => setShowNote(false)} className="flex-1">
                  Cancel
                </Button>
              </div>
            </div>
          )}
        </>
      )}
    </div>
  );
}
