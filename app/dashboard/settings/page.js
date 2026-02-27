"use client";

import { useState, useEffect } from "react";
import { useSession } from "next-auth/react";
import { Button } from "@/components/ui/button";
import { Input } from "@/components/ui/input";
import { Label } from "@/components/ui/label";
import { Card, CardContent } from "@/components/ui/card";
import { Tabs, TabsContent, TabsList, TabsTrigger } from "@/components/ui/tabs";
import { Avatar, AvatarImage, AvatarFallback } from "@/components/ui/avatar";
import { updateProfile, updatePassword, sendEmailVerificationOtp, verifyEmailOtp } from "./actions";
import { cn } from "@/lib/utils";
import { User, Lock, Loader2, Upload, Mail, ShieldCheck } from "lucide-react";
import {
  Dialog,
  DialogContent,
  DialogDescription,
  DialogFooter,
  DialogHeader,
  DialogTitle,
} from "@/components/ui/dialog";
import { toast } from "sonner";
import { useUserStore } from "@/store/userStore";

const EMAIL_REGEX = /^[^\s@]+@[^\s@]+\.[^\s@]+$/;
function isValidEmail(email) {
  if (!email || typeof email !== "string") return false;
  return EMAIL_REGEX.test(email.trim().toLowerCase());
}

function getInitials(name, email) {
  if (name && typeof name === "string") {
    const parts = name.trim().split(/\s+/);
    if (parts.length >= 2) return (parts[0][0] + parts[parts.length - 1][0]).toUpperCase();
    if (parts[0].length) return parts[0].slice(0, 2).toUpperCase();
  }
  if (email && typeof email === "string") return email.slice(0, 2).toUpperCase();
  return "?";
}

export default function SettingsPage() {
  const { data: session, update: updateSession } = useSession();
  const { mergeUser } = useUserStore();
  const [profileStatus, setProfileStatus] = useState({ type: null, message: null });
  const [passwordStatus, setPasswordStatus] = useState({ type: null, message: null });
  const [profilePending, setProfilePending] = useState(false);
  const [passwordPending, setPasswordPending] = useState(false);
  const [profileImageUrl, setProfileImageUrl] = useState(session?.user?.image ?? "");
  const [address, setAddress] = useState("");
  const [phone, setPhone] = useState("");
  const [uploadingImage, setUploadingImage] = useState(false);
  const [verifyOpen, setVerifyOpen] = useState(false);
  const [otpSent, setOtpSent] = useState(false);
  const [otpSending, setOtpSending] = useState(false);
  const [otpValue, setOtpValue] = useState("");
  const [verifyPending, setVerifyPending] = useState(false);

  useEffect(() => {
    if (session?.user?.image) setProfileImageUrl(session.user.image);
  }, [session?.user?.image]);

  useEffect(() => {
    let cancelled = false;
    async function fetchProfile() {
      try {
        const res = await fetch("/api/user/me");
        if (res.ok && !cancelled) {
          const data = await res.json();
          setAddress(data.address ?? "");
          setPhone(data.phone ?? "");
          if (data.image) setProfileImageUrl(data.image);
        }
      } catch (_) {}
    }
    fetchProfile();
    return () => { cancelled = true; };
  }, []);

  async function handleProfileImageChange(e) {
    const file = e.target.files?.[0];
    if (!file || !file.type.startsWith("image/")) {
      toast.error("Please select an image file.");
      return;
    }
    setUploadingImage(true);
    try {
      const formData = new FormData();
      formData.set("file", file);
      formData.set("folder", "profile");
      const res = await fetch("/api/upload", { method: "POST", body: formData });
      const data = await res.json();
      if (!res.ok) throw new Error(data.error || "Upload failed");
      setProfileImageUrl(data.url);
      toast.success("Image uploaded. Click Save profile to keep it.");
    } catch (err) {
      toast.error(err.message || "Upload failed");
    } finally {
      setUploadingImage(false);
    }
  }

  async function handleProfileSubmit(e) {
    e.preventDefault();
    setProfileStatus({ type: null, message: null });
    setProfilePending(true);
    const formData = new FormData(e.target);
    if (profileImageUrl) formData.set("image", profileImageUrl);
    formData.set("address", address);
    formData.set("phone", phone);
    const result = await updateProfile(formData);
    setProfilePending(false);
    if (result?.error) {
      setProfileStatus({ type: "error", message: result.error });
      toast.error(result.error);
      return;
    }
    setProfileStatus({ type: "success", message: "Profile updated." });
    toast.success("Profile updated successfully.");
    if (result?.user) {
      mergeUser(result.user);
    }
    await updateSession();
  }

  async function handlePasswordSubmit(e) {
    e.preventDefault();
    setPasswordStatus({ type: null, message: null });
    setPasswordPending(true);
    const formData = new FormData(e.target);
    const result = await updatePassword(formData);
    setPasswordPending(false);
    if (result?.error) {
      setPasswordStatus({ type: "error", message: result.error });
      toast.error(result.error);
      return;
    }
    setPasswordStatus({ type: "success", message: "Password updated." });
    toast.success("Password updated successfully.");
    e.target.reset();
  }

  async function handleSendOtp() {
    const email = session?.user?.email ?? "";
    if (!isValidEmail(email)) {
      toast.error("Please use a valid email address.");
      return;
    }
    setOtpSending(true);
    const result = await sendEmailVerificationOtp();
    setOtpSending(false);
    if (result?.error) {
      toast.error(result.error);
      return;
    }
    toast.success("Verification code sent to your email.");
    setOtpSent(true);
    setOtpValue("");
    setVerifyOpen(true);
  }

  async function handleVerifyOtp(e) {
    e.preventDefault();
    const formData = new FormData(e.target);
    setVerifyPending(true);
    const result = await verifyEmailOtp(formData);
    setVerifyPending(false);
    if (result?.error) {
      toast.error(result.error);
      return;
    }
    toast.success("Email verified successfully.");
    setVerifyOpen(false);
    setOtpSent(false);
    setOtpValue("");
    await updateSession();
  }

  const emailVerified = !!session?.user?.emailVerified;

  return (
    <div className="space-y-8 pb-10">
      <div>
        <h1 className="text-2xl font-bold text-[#101828]">Settings</h1>
        <p className="text-sm text-[#667085] mt-1">
          Update your profile details and security preferences.
        </p>
      </div>

      <div className="max-w-4xl">
        <Tabs defaultValue="profile" className="w-full">
          <TabsList className="bg-transparent border-b border-slate-100 rounded-none w-full justify-start h-auto p-0 gap-8 mb-8">
            <TabsTrigger
              value="profile"
              className="rounded-none border-b-2 border-transparent data-[state=active]:border-primary data-[state=active]:bg-transparent data-[state=active]:shadow-none data-[state=active]:text-primary pb-4 px-0 text-sm font-bold text-[#667085] transition-all flex items-center gap-2"
            >
              <User className="w-4 h-4" />
              Profile Settings
            </TabsTrigger>
            <TabsTrigger
              value="password"
              className="rounded-none border-b-2 border-transparent data-[state=active]:border-primary data-[state=active]:bg-transparent data-[state=active]:shadow-none data-[state=active]:text-primary pb-4 px-0 text-sm font-bold text-[#667085] transition-all flex items-center gap-2"
            >
              <Lock className="w-4 h-4" />
              Password & Security
            </TabsTrigger>
            <TabsTrigger
              value="email-verify"
              className="rounded-none border-b-2 border-transparent data-[state=active]:border-primary data-[state=active]:bg-transparent data-[state=active]:shadow-none data-[state=active]:text-primary pb-4 px-0 text-sm font-bold text-[#667085] transition-all flex items-center gap-2"
            >
              <Mail className="w-4 h-4" />
              Email verification
            </TabsTrigger>
          </TabsList>
          <TabsContent value="profile" className="focus-visible:outline-none">
            <Card className="border-slate-100 bg-white shadow-sm rounded-3xl overflow-hidden max-w-2xl">
              <CardContent className="p-8">
                <form onSubmit={handleProfileSubmit} className="space-y-6">
                  <div className="space-y-2">
                    <Label className="text-xs font-bold text-[#344054] uppercase tracking-wider">
                      Profile image
                    </Label>
                    <div className="flex items-center gap-4">
                      <Avatar className="h-20 w-20 rounded-full border-2 border-border">
                        {profileImageUrl ? (
                          <AvatarImage src={profileImageUrl} alt="" className="object-cover" />
                        ) : null}
                        <AvatarFallback className="text-lg">{getInitials(session?.user?.name, session?.user?.email)}</AvatarFallback>
                      </Avatar>
                      <div>
                        <Input
                          id="profile-image"
                          type="file"
                          accept="image/*"
                          className="hidden"
                          onChange={handleProfileImageChange}
                          disabled={uploadingImage}
                        />
                        <Label htmlFor="profile-image" className="cursor-pointer">
                          <Button type="button" variant="outline" size="sm" className="gap-2" asChild>
                            <span>
                              {uploadingImage ? <Loader2 className="w-4 h-4 animate-spin" /> : <Upload className="w-4 h-4" />}
                              {uploadingImage ? "Uploading…" : "Upload image"}
                            </span>
                          </Button>
                        </Label>
                        <p className="text-xs text-muted-foreground mt-1">Max 5MB. JPG, PNG, GIF, WebP.</p>
                      </div>
                    </div>
                  </div>
                  <div className="space-y-2">
                    <Label
                      htmlFor="name"
                      className="text-xs font-bold text-[#344054] uppercase tracking-wider"
                    >
                      Full Name
                    </Label>
                    <Input
                      id="name"
                      name="name"
                      type="text"
                      defaultValue={session?.user?.name ?? ""}
                      placeholder="Your name"
                    />
                  </div>
                  <div className="space-y-2">
                    <Label
                      htmlFor="email"
                      className="text-xs font-bold text-[#344054] uppercase tracking-wider"
                    >
                      Email Address
                    </Label>
                    <Input
                      id="email"
                      name="email"
                      type="email"
                      required
                      defaultValue={session?.user?.email ?? ""}
                      placeholder="you@example.com"
                    />
                  </div>
                  <div className="space-y-2">
                    <Label
                      htmlFor="phone"
                      className="text-xs font-bold text-[#344054] uppercase tracking-wider"
                    >
                      Phone
                    </Label>
                    <Input
                      id="phone"
                      name="phone"
                      type="tel"
                      value={phone}
                      onChange={(e) => setPhone(e.target.value)}
                      placeholder="+1 234 567 8900"
                    />
                  </div>
                  <div className="space-y-2">
                    <Label
                      htmlFor="address"
                      className="text-xs font-bold text-[#344054] uppercase tracking-wider"
                    >
                      Address
                    </Label>
                    <Input
                      id="address"
                      name="address"
                      type="text"
                      value={address}
                      onChange={(e) => setAddress(e.target.value)}
                      placeholder="Street, City, Country"
                    />
                  </div>
                  {profileStatus.message && (
                    <p
                      className={cn(
                        "text-sm",
                        profileStatus.type === "error"
                          ? "text-destructive"
                          : "text-green-600",
                      )}
                    >
                      {profileStatus.message}
                    </p>
                  )}
                  <Button
                    type="submit"
                    disabled={profilePending}
                    className="bg-primary hover:bg-primary/90 text-white font-bold h-11 px-6 rounded-xl shadow-sm shadow-primary/20 transition-all"
                  >
                    {profilePending ? (
                      <>
                        <Loader2 className="w-4 h-4 animate-spin mr-2" />
                        Saving…
                      </>
                    ) : (
                      "Save profile"
                    )}
                  </Button>
                </form>
              </CardContent>
            </Card>
          </TabsContent>
          <TabsContent value="password" className="focus-visible:outline-none">
            <Card className="border-slate-100 bg-white shadow-sm rounded-3xl overflow-hidden max-w-2xl">
              <CardContent className="p-8">
                <form onSubmit={handlePasswordSubmit} className="space-y-6">
                  <div className="space-y-2">
                    <Label
                      htmlFor="currentPassword"
                      className="text-xs font-bold text-[#344054] uppercase tracking-wider"
                    >
                      Current Password
                    </Label>
                    <Input
                      id="currentPassword"
                      name="currentPassword"
                      type="password"
                      required
                      placeholder="••••••••"
                      autoComplete="current-password"
                    />
                  </div>
                  <div className="space-y-2">
                    <Label
                      htmlFor="newPassword"
                      className="text-xs font-bold text-[#344054] uppercase tracking-wider"
                    >
                      New Password
                    </Label>
                    <Input
                      id="newPassword"
                      name="newPassword"
                      type="password"
                      required
                      minLength={6}
                      placeholder="••••••••"
                      autoComplete="new-password"
                    />
                  </div>
                  <div className="space-y-2">
                    <Label
                      htmlFor="confirmPassword"
                      className="text-xs font-bold text-[#344054] uppercase tracking-wider"
                    >
                      Confirm New Password
                    </Label>
                    <Input
                      id="confirmPassword"
                      name="confirmPassword"
                      type="password"
                      required
                      minLength={6}
                      placeholder="••••••••"
                      autoComplete="new-password"
                    />
                  </div>
                  {passwordStatus.message && (
                    <p
                      className={cn(
                        "text-sm",
                        passwordStatus.type === "error"
                          ? "text-destructive"
                          : "text-green-600",
                      )}
                    >
                      {passwordStatus.message}
                    </p>
                  )}
                  <Button
                    type="submit"
                    disabled={passwordPending}
                    className="bg-primary hover:bg-primary/90 text-white font-bold h-11 px-6 rounded-xl shadow-sm shadow-primary/20 transition-all"
                  >
                    {passwordPending ? (
                      <>
                        <Loader2 className="w-4 h-4 animate-spin mr-2" />
                        Updating…
                      </>
                    ) : (
                      "Update Password"
                    )}
                  </Button>
                </form>
              </CardContent>
            </Card>
          </TabsContent>
          <TabsContent value="email-verify" className="focus-visible:outline-none">
            <Card className="border-slate-100 bg-white shadow-sm rounded-3xl overflow-hidden max-w-2xl">
              <CardContent className="p-8">
                <p className="text-sm text-amber-800 bg-amber-50 border border-amber-200 rounded-xl px-4 py-3 mb-6">
                  Please use your own email address to receive the verification code.
                </p>
                <div className="space-y-4">
                  <div className="space-y-2">
                    <Label className="text-xs font-bold text-[#344054] uppercase tracking-wider">
                      Email address
                    </Label>
                    <p className="text-sm text-[#667085]">{session?.user?.email ?? "—"}</p>
                  </div>
                  {emailVerified ? (
                    <div className="flex items-center gap-2 text-green-700">
                      <ShieldCheck className="w-5 h-5 shrink-0" />
                      <span className="text-sm font-medium">Your email is verified.</span>
                    </div>
                  ) : (
                    <Button
                      type="button"
                      onClick={handleSendOtp}
                      disabled={otpSending || !session?.user?.email}
                      className="bg-primary hover:bg-primary/90 text-white font-bold h-11 px-6 rounded-xl shadow-sm"
                    >
                      {otpSending ? (
                        <>
                          <Loader2 className="w-4 h-4 animate-spin mr-2" />
                          Sending…
                        </>
                      ) : (
                        "Send verification code"
                      )}
                    </Button>
                  )}
                </div>
              </CardContent>
            </Card>
          </TabsContent>
        </Tabs>
      </div>

      <Dialog open={verifyOpen} onOpenChange={setVerifyOpen}>
        <DialogContent className="sm:max-w-md">
          <DialogHeader>
            <DialogTitle>Verify your email</DialogTitle>
            <DialogDescription>
              Enter the 6-digit code we sent to {session?.user?.email ?? "your email"}.
            </DialogDescription>
          </DialogHeader>
          <form onSubmit={handleVerifyOtp} className="space-y-4">
            <div className="space-y-2">
              <Label htmlFor="otp" className="text-xs font-bold text-[#344054] uppercase tracking-wider">
                Verification code
              </Label>
              <Input
                id="otp"
                name="otp"
                type="text"
                inputMode="numeric"
                autoComplete="one-time-code"
                maxLength={6}
                placeholder="000000"
                value={otpValue}
                onChange={(e) => setOtpValue(e.target.value.replace(/\D/g, "").slice(0, 6))}
                className="text-center text-lg tracking-[0.3em] font-mono"
              />
            </div>
            <DialogFooter className="gap-2 sm:gap-0">
              <Button
                type="button"
                variant="outline"
                onClick={() => { setVerifyOpen(false); setOtpValue(""); }}
              >
                Cancel
              </Button>
              <Button
                type="submit"
                disabled={verifyPending || otpValue.length !== 6}
                className="bg-primary hover:bg-primary/90 text-white"
              >
                {verifyPending ? (
                  <>
                    <Loader2 className="w-4 h-4 animate-spin mr-2" />
                    Verifying…
                  </>
                ) : (
                  "Verify"
                )}
              </Button>
            </DialogFooter>
          </form>
        </DialogContent>
      </Dialog>
    </div>
  );
}
