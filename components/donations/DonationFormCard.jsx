"use client";

import { useState } from "react";
import { Button } from "@/components/ui/button";
import { Input } from "@/components/ui/input";
import { Label } from "@/components/ui/label";
import { Card, CardContent, CardFooter } from "@/components/ui/card";
import { ArrowRight, Lock, Loader2 } from "lucide-react";
import { cn } from "@/lib/utils";
import { createDonationCheckoutSession } from "@/app/donate/actions";

const PRESET_AMOUNTS = [10, 25, 50, 100, 250, 500];

export function DonationFormCard({ campaignId = null }) {
    const [selectedAmount, setSelectedAmount] = useState(10);
    const [customAmount, setCustomAmount] = useState("");
    const [loading, setLoading] = useState(false);
    const [error, setError] = useState("");

    async function handleSubmit(e) {
        e.preventDefault();
        const amount = customAmount ? parseFloat(customAmount) : selectedAmount;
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

    return (
        <Card className="border shadow-lg rounded-2xl overflow-hidden">
            <form onSubmit={handleSubmit}>
                <CardContent className="p-8 space-y-6">
                    <h3 className="text-2xl font-heading font-bold text-secondary leading-tight">
                        Help children access school and education.
                    </h3>
                    <p className="text-muted-foreground leading-relaxed text-sm">
                        Your donation helps deliver critical support — from emergency relief and education to clean water and shelter. Every contribution brings comfort, restores dignity, and empowers a brighter future.
                    </p>
                    <div className="space-y-3">
                        <div className="flex items-center justify-between gap-2">
                            <Label htmlFor="amount" className="text-secondary font-medium">
                                Donation Amount *
                            </Label>
                            <span className="text-sm text-muted-foreground border rounded-md px-2 py-1">
                                USD <span className="text-secondary font-medium">US$</span>
                            </span>
                        </div>
                        <div className="grid grid-cols-3 gap-2">
                            {PRESET_AMOUNTS.map((amount) => (
                                <Button
                                    key={amount}
                                    type="button"
                                    variant={selectedAmount === amount && !customAmount ? "default" : "outline"}
                                    className={cn(
                                        "rounded-lg border-2 font-bold",
                                        selectedAmount === amount && !customAmount
                                            ? "bg-primary text-white border-primary"
                                            : "bg-white hover:bg-muted/50"
                                    )}
                                    onClick={() => {
                                        setSelectedAmount(amount);
                                        setCustomAmount("");
                                    }}
                                >
                                    US${amount.toFixed(2)}
                                </Button>
                            ))}
                        </div>
                        <Input
                            id="amount"
                            type="number"
                            min="1"
                            step="0.01"
                            placeholder="Enter custom amount"
                            className="h-12 rounded-lg"
                            value={customAmount}
                            onChange={(e) => {
                                setCustomAmount(e.target.value);
                                if (e.target.value) setSelectedAmount(0);
                            }}
                        />
                    </div>
                </CardContent>
                <CardFooter className="p-8 pt-0 flex flex-col gap-4">
                    {error && (
                        <p className="text-sm text-red-600 bg-red-50 border border-red-200 rounded-lg p-3" role="alert">
                            {error}
                        </p>
                    )}
                    <Button
                        type="submit"
                        size="lg"
                        disabled={loading}
                        className="w-full rounded-lg h-12 font-bold bg-primary hover:bg-primary/90 text-white disabled:opacity-70"
                    >
                        {loading ? (
                            <>
                                <Loader2 className="mr-2 h-4 w-4 animate-spin" aria-hidden />
                                Processing…
                            </>
                        ) : (
                            <>
                                Donate Now <ArrowRight className="ml-2 h-4 w-4" />
                            </>
                        )}
                    </Button>
                    <p className="flex items-center justify-center gap-2 text-sm text-muted-foreground">
                        <Lock className="w-4 h-4" />
                        100% Secure Donation
                    </p>
                </CardFooter>
            </form>
        </Card>
    );
}
