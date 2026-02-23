"use client";

import { useState } from "react";
import { useSession } from "next-auth/react";
import { toast } from "sonner";
import { Button } from "@/components/ui/button";
import { Input } from "@/components/ui/input";
import { Label } from "@/components/ui/label";
import { Card, CardContent, CardFooter, CardHeader, CardTitle } from "@/components/ui/card";
import { Tabs, TabsContent, TabsList, TabsTrigger } from "@/components/ui/tabs";
import { ArrowRight, Lock, Loader2, CreditCard, Smartphone, CheckCircle } from "lucide-react";
import { cn } from "@/lib/utils";
import { createDonationCheckoutSession } from "@/app/donate/actions";
import { DONATION_ACCOUNTS } from "@/lib/donationAccounts";

const PRESET_AMOUNTS_USD = [10, 25, 50, 100, 250, 500];
const PRESET_AMOUNTS_PKR = [500, 1000, 2500, 5000, 10000, 25000];

export function DonationFormCard({ campaignId = null }) {
  const { data: session } = useSession();
  const isAdmin = session?.user?.role === "admin";
  const [paymentType, setPaymentType] = useState("online");
  const [manualMethod, setManualMethod] = useState("jazzcash");
  const [selectedAmountUsd, setSelectedAmountUsd] = useState(10);
  const [customAmountUsd, setCustomAmountUsd] = useState("");
  const [selectedAmountPkr, setSelectedAmountPkr] = useState(500);
  const [customAmountPkr, setCustomAmountPkr] = useState("");
  const [note, setNote] = useState("");
  const [screenshot, setScreenshot] = useState(null);
  const [loading, setLoading] = useState(false);
  const [error, setError] = useState("");
  const [success, setSuccess] = useState(false);

  async function handleOnlineSubmit(e) {
    e.preventDefault();
    if (isAdmin) {
      toast.error("Admins cannot make donations. You can view the site but cannot donate.");
      return;
    }
    const amount = customAmountUsd ? parseFloat(customAmountUsd) : selectedAmountUsd;
    if (!Number.isFinite(amount) || amount < 1) {
      setError("Please enter a valid amount (minimum $1).");
      return;
    }
    setError("");
    setLoading(true);
    const formData = new FormData();
    formData.set("amount", amount.toString());
    if (campaignId) formData.set("campaignId", campaignId);
    if (typeof window !== "undefined") formData.set("cancelUrl", window.location.href);
    const result = await createDonationCheckoutSession(formData);
    setLoading(false);
    if (result.success && result.url) {
      window.location.href = result.url;
      return;
    }
    setError(result.error || "Something went wrong. Please try again.");
  }

  async function handleManualSubmit(e) {
    e.preventDefault();
    if (isAdmin) {
      toast.error("Admins cannot make donations. You can view the site but cannot donate.");
      return;
    }
    const amount = customAmountPkr ? parseFloat(customAmountPkr) : selectedAmountPkr;
    if (!Number.isFinite(amount) || amount < 1) {
      setError("Please enter a valid amount (minimum 1 PKR).");
      return;
    }
    setError("");
    setLoading(true);
    try {
      const formData = new FormData();
      formData.set("amount", amount.toString());
      formData.set("paymentMethod", manualMethod);
      if (note) formData.set("note", note);
      if (campaignId) formData.set("campaignId", campaignId);
      if (screenshot) formData.append("screenshot", screenshot);
      const res = await fetch("/api/donations", { method: "POST", body: formData });
      const data = await res.json();
      setLoading(false);
      if (!res.ok) {
        setError(data.error || "Failed to submit. Please try again.");
        return;
      }
      setSuccess(true);
    } catch (err) {
      setLoading(false);
      setError("Something went wrong. Please try again.");
    }
  }

  const account = DONATION_ACCOUNTS[manualMethod];

  if (success) {
    return (
      <Card className="border shadow-sm rounded-xl py-0 overflow-hidden">
        <CardContent className="p-8 text-center space-y-4">
          <CheckCircle className="w-14 h-14 text-green-600 mx-auto" />
          <h3 className="text-xl font-heading font-bold text-secondary">Thank you!</h3>
          <p className="text-muted-foreground text-sm">
            Your donation has been recorded. We will verify the payment and update the status. You can track it in your dashboard.
          </p>
          <Button variant="outline" className="rounded-lg font-bold" onClick={() => { setSuccess(false); setNote(""); setScreenshot(null); }}>
            Make another donation
          </Button>
        </CardContent>
      </Card>
    );
  }

  return (
    <Card className="border shadow-sm rounded-xl py-0 overflow-hidden">
      <CardHeader className="pb-4">
        <CardTitle className="text-xl">Choose how to give</CardTitle>
      </CardHeader>
      <CardContent className="space-y-6">
        <Tabs value={paymentType} onValueChange={setPaymentType} className="w-full">
          <TabsList className="grid w-full grid-cols-2 rounded-lg bg-muted p-1">
            <TabsTrigger value="online" className="gap-2 rounded-md">
              <CreditCard className="w-4 h-4" />
              Online (Card)
            </TabsTrigger>
            <TabsTrigger value="manual" className="gap-2 rounded-md">
              <Smartphone className="w-4 h-4" />
              JazzCash / Bank
            </TabsTrigger>
          </TabsList>

          <TabsContent value="online" className="mt-6 space-y-6">
            <p className="text-muted-foreground text-sm">
              Pay securely with card via Stripe. Amount in USD.
            </p>
            <form id="donate-online" onSubmit={handleOnlineSubmit} className="space-y-4">
              <div className="space-y-2">
                <Label>Amount (USD) *</Label>
                <div className="grid grid-cols-3 gap-2">
                  {PRESET_AMOUNTS_USD.map((amt) => (
                    <Button
                      key={amt}
                      type="button"
                      variant={selectedAmountUsd === amt && !customAmountUsd ? "default" : "outline"}
                      className="rounded-lg"
                      onClick={() => {
                        setSelectedAmountUsd(amt);
                        setCustomAmountUsd("");
                      }}
                    >
                      ${amt}
                    </Button>
                  ))}
                </div>
                <Input
                  type="number"
                  min="1"
                  step="0.01"
                  placeholder="Custom amount (USD)"
                  value={customAmountUsd}
                  onChange={(e) => {
                    setCustomAmountUsd(e.target.value);
                    if (e.target.value) setSelectedAmountUsd(0);
                  }}
                />
              </div>
            </form>
          </TabsContent>

          <TabsContent value="manual" className="mt-6 space-y-6">
            <div className="space-y-2">
              <Label>Transfer via</Label>
              <Tabs value={manualMethod} onValueChange={setManualMethod} className="w-full">
                <TabsList className="grid w-full grid-cols-3 rounded-lg bg-muted p-1">
                  <TabsTrigger value="jazzcash" className="rounded-md text-xs sm:text-sm">JazzCash</TabsTrigger>
                  <TabsTrigger value="easypaisa" className="rounded-md text-xs sm:text-sm">EasyPaisa</TabsTrigger>
                  <TabsTrigger value="bank_transfer" className="rounded-md text-xs sm:text-sm">Bank</TabsTrigger>
                </TabsList>
                <div className="mt-4 rounded-lg border border-border bg-muted/30 p-4 space-y-2">
                  <p className="font-medium text-secondary">{account.title}</p>
                  {"number" in account && (
                    <p className="text-sm">
                      <span className="text-muted-foreground">Number:</span>{" "}
                      <span className="font-mono font-medium">{account.number}</span>
                    </p>
                  )}
                  {"bankName" in account && (
                    <>
                      <p className="text-sm"><span className="text-muted-foreground">Bank:</span> {account.bankName}</p>
                      <p className="text-sm"><span className="text-muted-foreground">Account:</span> {account.accountNumber}</p>
                      {account.iban && (
                        <p className="text-sm"><span className="text-muted-foreground">IBAN:</span> {account.iban}</p>
                      )}
                    </>
                  )}
                  {"accountTitle" in account && (
                    <p className="text-sm"><span className="text-muted-foreground">Title:</span> {account.accountTitle}</p>
                  )}
                  {account.note && (
                    <p className="text-xs text-muted-foreground mt-2">{account.note}</p>
                  )}
                </div>
              </Tabs>
            </div>

            <form id="donate-manual" onSubmit={handleManualSubmit} className="space-y-4">
              <div className="space-y-2">
                <Label>Amount (PKR) *</Label>
                <div className="grid grid-cols-3 gap-2">
                  {PRESET_AMOUNTS_PKR.map((amt) => (
                    <Button
                      key={amt}
                      type="button"
                      variant={selectedAmountPkr === amt && !customAmountPkr ? "default" : "outline"}
                      className="rounded-lg text-sm"
                      onClick={() => {
                        setSelectedAmountPkr(amt);
                        setCustomAmountPkr("");
                      }}
                    >
                      {amt.toLocaleString()}
                    </Button>
                  ))}
                </div>
                <Input
                  type="number"
                  min="1"
                  step="1"
                  placeholder="Custom amount (PKR)"
                  value={customAmountPkr}
                  onChange={(e) => {
                    setCustomAmountPkr(e.target.value);
                    if (e.target.value) setSelectedAmountPkr(0);
                  }}
                />
              </div>
              <div className="space-y-2">
                <Label htmlFor="note">Note (optional)</Label>
                <Input
                  id="note"
                  placeholder="Reference or message"
                  value={note}
                  onChange={(e) => setNote(e.target.value)}
                />
              </div>
              <div className="space-y-2">
                <Label htmlFor="screenshot">Screenshot of payment (optional)</Label>
                <div className="flex items-center gap-2">
                  <Input
                    id="screenshot"
                    type="file"
                    accept="image/*"
                    className="cursor-pointer"
                    onChange={(e) => setScreenshot(e.target.files?.[0] || null)}
                  />
                  {screenshot && (
                    <span className="text-sm text-muted-foreground truncate max-w-[120px]">
                      {screenshot.name}
                    </span>
                  )}
                </div>
                <p className="text-xs text-muted-foreground">
                  Upload a screenshot of your transfer so we can match and confirm your donation.
                </p>
              </div>
            </form>
          </TabsContent>
        </Tabs>
      </CardContent>
      <CardFooter className="flex flex-col gap-4">
        {error && (
          <p className="text-sm text-red-600 bg-red-50 border border-red-200 rounded-lg p-3 w-full" role="alert">
            {error}
          </p>
        )}
        {success && (
          <p className="text-sm text-green-700 bg-green-50 border border-green-200 rounded-lg p-3 w-full">
            Thank you! Your donation has been recorded. We will verify the payment and update the status.
          </p>
        )}
        {paymentType === "online" ? (
          <Button
            type="submit"
            form="donate-online"
            size="lg"
            disabled={loading}
            className="w-full rounded-lg h-12 font-bold bg-primary hover:bg-primary/90 text-white disabled:opacity-70"
          >
            {loading ? (
              <><Loader2 className="mr-2 h-4 w-4 animate-spin" /> Processing…</>
            ) : (
              <>Pay with Card <ArrowRight className="ml-2 h-4 w-4" /></>
            )}
          </Button>
        ) : (
          <Button
            type="submit"
            form="donate-manual"
            size="lg"
            disabled={loading || success}
            className="w-full rounded-lg h-12 font-bold bg-primary hover:bg-primary/90 text-white disabled:opacity-70"
          >
            {loading ? (
              <><Loader2 className="mr-2 h-4 w-4 animate-spin" /> Submitting…</>
            ) : success ? (
              "Submitted"
            ) : (
              <>Submit donation <ArrowRight className="ml-2 h-4 w-4" /></>
            )}
          </Button>
        )}
        <p className="flex items-center justify-center gap-2 text-sm text-muted-foreground">
          <Lock className="w-4 h-4" />
          100% Secure
        </p>
      </CardFooter>
    </Card>
  );
}
