"use client";

import { useState } from "react";
import Link from "next/link";
import Image from "next/image";
import {
    Dialog,
    DialogContent,
    DialogTitle,
    DialogTrigger,
} from "@/components/ui/dialog";
import { Button } from "@/components/ui/button";
import { Input } from "@/components/ui/input";
import { Label } from "@/components/ui/label";
import { Checkbox } from "@/components/ui/checkbox";
import { ArrowRight, X } from "lucide-react";
import { cn } from "@/lib/utils";

export function AuthModal({ trigger }) {
    const [open, setOpen] = useState(false);
    const [rememberMe, setRememberMe] = useState(false);

    return (
        <Dialog open={open} onOpenChange={setOpen}>
            <DialogTrigger asChild>{trigger}</DialogTrigger>
            <DialogContent
                showCloseButton={false}
                className="max-w-4xl w-[calc(100%-2rem)] p-0 gap-0 overflow-hidden rounded-2xl border-0 shadow-2xl"
            >
                <button
                    type="button"
                    onClick={() => setOpen(false)}
                    className="absolute top-4 right-4 z-10 rounded-full p-2 bg-black/20 hover:bg-black/30 text-white transition-colors"
                    aria-label="Close"
                >
                    <X className="w-5 h-5" />
                </button>

                <div className="grid md:grid-cols-2 min-h-[480px]">
                    {/* Left: Create Account */}
                    <div className="relative bg-secondary min-h-[320px] md:min-h-0 flex flex-col items-center justify-center text-center px-8 py-12">
                        <div className="absolute inset-0">
                            <Image
                                src="https://images.unsplash.com/photo-1416879595882-3373a0480b5b?q=80&w=800&auto=format&fit=crop"
                                alt=""
                                fill
                                className="object-cover opacity-80"
                            />
                            <div className="absolute inset-0 bg-black/50" />
                        </div>
                        <div className="relative z-10 space-y-6">
                            <DialogTitle className="text-2xl md:text-3xl font-heading font-bold text-white">
                                Create Account
                            </DialogTitle>
                            <p className="text-white/90 text-sm max-w-xs mx-auto">
                                Register to support causes you care about and follow your impact.
                            </p>
                            <Button
                                size="lg"
                                className="rounded-full bg-primary hover:bg-primary/90 text-white font-bold px-8"
                                onClick={() => setOpen(false)}
                                asChild
                            >
                                <Link href="/contact">
                                    Sign Up <ArrowRight className="ml-2 h-4 w-4" />
                                </Link>
                            </Button>
                        </div>
                    </div>

                    {/* Right: Sign in */}
                    <div className="bg-white flex flex-col justify-center p-8 md:p-10">
                        <h2 className="text-2xl font-heading font-bold text-secondary mb-6">
                            Sign in to Khidmateinsaniyat
                        </h2>
                        <form
                            onSubmit={(e) => e.preventDefault()}
                            className="space-y-4"
                        >
                            <div className="space-y-2">
                                <Label htmlFor="auth-email" className="text-secondary font-medium">
                                    Username or Email Address
                                </Label>
                                <Input
                                    id="auth-email"
                                    type="text"
                                    placeholder="Username or Email Address"
                                    className="h-11 rounded-lg"
                                />
                            </div>
                            <div className="space-y-2">
                                <Label htmlFor="auth-password" className="text-secondary font-medium">
                                    Password
                                </Label>
                                <Input
                                    id="auth-password"
                                    type="password"
                                    placeholder="Password"
                                    className="h-11 rounded-lg"
                                />
                            </div>
                            <div className="flex items-center gap-3">
                                <Checkbox
                                    id="auth-remember"
                                    checked={rememberMe}
                                    onCheckedChange={(c) => setRememberMe(c === true)}
                                    className="rounded"
                                />
                                <Label htmlFor="auth-remember" className="font-normal text-secondary cursor-pointer">
                                    Remember Me
                                </Label>
                            </div>
                            <Button
                                type="submit"
                                size="lg"
                                className="w-full rounded-full bg-primary hover:bg-primary/90 text-white font-bold h-12"
                            >
                                Sign In <ArrowRight className="ml-2 h-4 w-4" />
                            </Button>
                        </form>
                        <div className="flex justify-between items-center mt-6 text-sm">
                            <Link href="/contact?subject=password-reset" className="text-primary hover:underline" onClick={() => setOpen(false)}>
                                Lost Your Password?
                            </Link>
                            <Link href="/contact?subject=signup" className="text-primary hover:underline font-medium" onClick={() => setOpen(false)}>
                                Create Account
                            </Link>
                        </div>
                    </div>
                </div>
            </DialogContent>
        </Dialog>
    );
}
