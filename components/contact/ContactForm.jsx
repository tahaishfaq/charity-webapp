"use client";

import { useState } from "react";
import { Button } from "@/components/ui/button";
import { Input } from "@/components/ui/input";
import { Textarea } from "@/components/ui/textarea";
import { Checkbox } from "@/components/ui/checkbox";
import { Label } from "@/components/ui/label";
import { ArrowRight, Loader2 } from "lucide-react";
import Link from "next/link";
import { submitContactForm } from "@/app/contact/actions";

export function ContactForm() {
    const [agreed, setAgreed] = useState(false);
    const [status, setStatus] = useState(null); // "loading" | "success" | "error"
    const [errorMessage, setErrorMessage] = useState("");

    async function handleSubmit(e) {
        e.preventDefault();
        if (!agreed) return;
        setStatus("loading");
        setErrorMessage("");
        const formData = new FormData(e.currentTarget);
        formData.set("privacy", agreed ? "true" : "false");
        const result = await submitContactForm(formData);
        if (result.success) {
            setStatus("success");
            e.currentTarget.reset();
            setAgreed(false);
        } else {
            setStatus("error");
            setErrorMessage(result.error || "Something went wrong. Please try again or email us.");
        }
    }

    return (
        <form onSubmit={handleSubmit} className="bg-white rounded-2xl shadow-lg p-8 space-y-6">
            <div className="grid grid-cols-1 sm:grid-cols-2 gap-4">
                <div className="space-y-2">
                    <Label htmlFor="firstName" className="sr-only">
                        First Name
                    </Label>
                    <Input
                        id="firstName"
                        name="firstName"
                        placeholder="John"
                        className="h-11 rounded-lg"
                        required
                    />
                </div>
                <div className="space-y-2">
                    <Label htmlFor="lastName" className="sr-only">
                        Last Name
                    </Label>
                    <Input
                        id="lastName"
                        name="lastName"
                        placeholder="Doe"
                        className="h-11 rounded-lg"
                        required
                    />
                </div>
            </div>
            <div className="space-y-2">
                <Label htmlFor="email" className="sr-only">
                    Email Address
                </Label>
                <Input
                    id="email"
                    name="email"
                    type="email"
                    placeholder="yourname@example.com"
                    className="h-11 rounded-lg"
                    required
                />
            </div>
            <div className="space-y-2">
                <Label htmlFor="phone" className="sr-only">
                    Phone Number
                </Label>
                <Input
                    id="phone"
                    name="phone"
                    type="tel"
                    placeholder="e.g. +44 7700 900123"
                    className="h-11 rounded-lg"
                />
            </div>
            <div className="space-y-2">
                <Label htmlFor="company" className="sr-only">
                    Company Name
                </Label>
                <Input
                    id="company"
                    name="company"
                    placeholder="Your Company"
                    className="h-11 rounded-lg"
                />
            </div>
            <div className="space-y-2">
                <Label htmlFor="message" className="sr-only">
                    Your Message
                </Label>
                <Textarea
                    id="message"
                    name="message"
                    placeholder="Type your message here..."
                    rows={5}
                    className="min-h-[120px] rounded-lg resize-y"
                    required
                />
            </div>
            <div className="flex items-start gap-3">
                <Checkbox
                    id="privacy"
                    checked={agreed}
                    onCheckedChange={(checked) => setAgreed(checked === true)}
                    className="mt-1"
                    aria-required
                />
                <Label
                    htmlFor="privacy"
                    className="text-sm text-muted-foreground leading-relaxed cursor-pointer font-normal"
                >
                    I agree to the processing of my data as described in the{" "}
                    <Link href="/privacy" className="text-primary underline hover:no-underline">
                        Privacy Policy
                    </Link>
                    .
                </Label>
            </div>
            {status === "success" && (
                <p className="text-sm text-green-600 bg-green-50 border border-green-200 rounded-lg p-3" role="status">
                    Thank you. We&apos;ll get back to you soon.
                </p>
            )}
            {status === "error" && (
                <p className="text-sm text-red-600 bg-red-50 border border-red-200 rounded-lg p-3" role="alert">
                    {errorMessage}
                </p>
            )}
            <Button
                type="submit"
                size="lg"
                disabled={status === "loading"}
                className="w-full rounded-lg h-12 font-bold bg-primary hover:bg-primary/90 text-white disabled:opacity-70"
            >
                {status === "loading" ? (
                    <>
                        <Loader2 className="mr-2 h-4 w-4 animate-spin" aria-hidden />
                        Sending…
                    </>
                ) : (
                    <>
                        Send Message <ArrowRight className="ml-2 h-4 w-4" />
                    </>
                )}
            </Button>
        </form>
    );
}
