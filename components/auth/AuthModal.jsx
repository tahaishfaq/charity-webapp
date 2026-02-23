"use client";

import { useState } from "react";
import Link from "next/link";
import Image from "next/image";
import { signIn } from "next-auth/react";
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
import { ArrowRight, X, Loader2 } from "lucide-react";

export function AuthModal({ trigger }) {
  const [open, setOpen] = useState(false);
  const [mode, setMode] = useState("signin");
  const [rememberMe, setRememberMe] = useState(false);
  const [loading, setLoading] = useState(false);
  const [error, setError] = useState("");

  const handleSignIn = async (e) => {
    e.preventDefault();
    setError("");
    const form = e.target;
    const email = form.authEmail?.value?.trim();
    const password = form.authPassword?.value;
    if (!email || !password) {
      setError("Please enter email and password.");
      return;
    }
    setLoading(true);
    const callbackUrl = typeof window !== "undefined" ? (new URLSearchParams(window.location.search).get("callbackUrl") || "/dashboard") : "/dashboard";
    const res = await signIn("credentials", {
      email,
      password,
      callbackUrl,
      redirect: false,
    });
    setLoading(false);
    if (res?.error) {
      setError("Invalid email or password.");
      return;
    }
    setOpen(false);
    if (res?.url) window.location.href = res.url;
  };

  const handleRegister = async (e) => {
    e.preventDefault();
    setError("");
    const form = e.target;
    const name = form.regName?.value?.trim();
    const email = form.regEmail?.value?.trim();
    const password = form.regPassword?.value;
    if (!email) {
      setError("Please enter your email.");
      return;
    }
    if (!password || password.length < 6) {
      setError("Password must be at least 6 characters.");
      return;
    }
    setLoading(true);
    try {
      const r = await fetch("/api/auth/register", {
        method: "POST",
        headers: { "Content-Type": "application/json" },
        body: JSON.stringify({ name, email, password }),
      });
      const data = await r.json().catch(() => ({}));
      if (!r.ok) {
        setError(data.error || "Registration failed.");
        setLoading(false);
        return;
      }
      const signInRes = await signIn("credentials", {
        email,
        password,
        callbackUrl: "/dashboard",
        redirect: false,
      });
      setLoading(false);
      if (signInRes?.error) {
        setError("Account created. Please sign in.");
        return;
      }
      setOpen(false);
      if (signInRes?.url) window.location.href = signInRes.url;
    } catch (_) {
      setError("Something went wrong. Please try again.");
      setLoading(false);
    }
  };

  return (
    <Dialog open={open} onOpenChange={(o) => { setOpen(o); setError(""); setMode("signin"); }}>
      <DialogTrigger asChild>{trigger}</DialogTrigger>
      <DialogContent
        showCloseButton={false}
        className="min-w-3xl max-w-3xl w-[calc(100%-2rem)] max-h-[90vh] p-0 gap-0 overflow-hidden rounded-2xl border-0 shadow-2xl"
      >
        <button
          type="button"
          onClick={() => setOpen(false)}
          className="absolute top-4 right-4 z-10 rounded-full p-2 bg-black/20 hover:bg-black/30 text-white transition-colors"
          aria-label="Close"
        >
          <X className="w-5 h-5" />
        </button>

        <div className="grid md:grid-cols-2 min-h-[400px] md:min-h-[480px]">
          {/* Left: Create Account CTA */}
          <div className="relative bg-secondary min-h-[280px] md:min-h-0 flex flex-col items-center justify-center text-center px-6 py-10 md:px-8 md:py-12">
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
                type="button"
                className="rounded-full bg-primary hover:bg-primary/90 text-white font-bold px-8"
                onClick={() => { setMode("register"); setError(""); }}
              >
                Sign Up <ArrowRight className="ml-2 h-4 w-4" />
              </Button>
            </div>
          </div>

          {/* Right: Sign in or Register form */}
          <div className="bg-white flex flex-col justify-center p-6 pt-14 pr-14 md:p-10 md:pt-12 md:pr-12 min-w-0 overflow-auto">
            {mode === "signin" ? (
              <>
                <h2 className="text-xl md:text-2xl font-heading font-bold text-secondary mb-6 leading-tight">
                  Sign in to
                  <br />
                  Khidmateinsaniyat
                </h2>
                <form id="auth-signin-form" onSubmit={handleSignIn} className="space-y-4">
                  {error && <p className="text-sm text-red-600">{error}</p>}
                  <div className="space-y-2">
                    <Label htmlFor="auth-email" className="text-secondary font-medium">
                      Email Address
                    </Label>
                    <Input
                      id="auth-email"
                      name="authEmail"
                      type="email"
                      placeholder="Email Address"
                      className="h-11 rounded-lg"
                      required
                    />
                  </div>
                  <div className="space-y-2">
                    <Label htmlFor="auth-password" className="text-secondary font-medium">
                      Password
                    </Label>
                    <Input
                      id="auth-password"
                      name="authPassword"
                      type="password"
                      placeholder="Password"
                      className="h-11 rounded-lg"
                      required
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
                    disabled={loading}
                    className="w-full rounded-full bg-primary hover:bg-primary/90 text-white font-bold h-12"
                  >
                    {loading ? <Loader2 className="w-5 h-5 animate-spin" /> : <>Sign In <ArrowRight className="ml-2 h-4 w-4" /></>}
                  </Button>
                </form>
                <div className="flex justify-between items-center mt-6 text-sm">
                  <Link href="/contact?subject=password-reset" className="text-primary hover:underline" onClick={() => setOpen(false)}>
                    Lost Your Password?
                  </Link>
                  <button type="button" className="text-primary hover:underline font-medium" onClick={() => { setMode("register"); setError(""); }}>
                    Create Account
                  </button>
                </div>
              </>
            ) : (
              <>
                <h2 className="text-xl md:text-2xl font-heading font-bold text-secondary mb-6 leading-tight">
                  Create Account
                </h2>
                <form onSubmit={handleRegister} className="space-y-4">
                  {error && <p className="text-sm text-red-600">{error}</p>}
                  <div className="space-y-2">
                    <Label htmlFor="reg-name" className="text-secondary font-medium">Name</Label>
                    <Input id="reg-name" name="regName" type="text" placeholder="Your name" className="h-11 rounded-lg" />
                  </div>
                  <div className="space-y-2">
                    <Label htmlFor="reg-email" className="text-secondary font-medium">Email</Label>
                    <Input id="reg-email" name="regEmail" type="email" placeholder="Email" className="h-11 rounded-lg" required />
                  </div>
                  <div className="space-y-2">
                    <Label htmlFor="reg-password" className="text-secondary font-medium">Password (min 6)</Label>
                    <Input id="reg-password" name="regPassword" type="password" placeholder="Password" className="h-11 rounded-lg" required minLength={6} />
                  </div>
                  <Button
                    type="submit"
                    size="lg"
                    disabled={loading}
                    className="w-full rounded-full bg-primary hover:bg-primary/90 text-white font-bold h-12"
                  >
                    {loading ? <Loader2 className="w-5 h-5 animate-spin" /> : <>Create Account <ArrowRight className="ml-2 h-4 w-4" /></>}
                  </Button>
                </form>
                <p className="mt-6 text-sm text-muted-foreground">
                  Already have an account?{" "}
                  <button type="button" className="text-primary hover:underline font-medium" onClick={() => { setMode("signin"); setError(""); }}>
                    Sign in
                  </button>
                </p>
              </>
            )}
          </div>
        </div>
      </DialogContent>
    </Dialog>
  );
}
