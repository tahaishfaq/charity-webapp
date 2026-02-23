"use client";

import { useState, useEffect } from "react";
import { useSession } from "next-auth/react";
import { Button } from "@/components/ui/button";
import { Input } from "@/components/ui/input";
import { Label } from "@/components/ui/label";
import { Card, CardContent } from "@/components/ui/card";
import { Tabs, TabsContent, TabsList, TabsTrigger } from "@/components/ui/tabs";
import { Avatar, AvatarImage, AvatarFallback } from "@/components/ui/avatar";
import { updateProfile, updatePassword } from "./actions";
import { cn } from "@/lib/utils";
import { User, Lock, Loader2, Upload } from "lucide-react";
import { toast } from "sonner";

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
  const [profileStatus, setProfileStatus] = useState({ type: null, message: null });
  const [passwordStatus, setPasswordStatus] = useState({ type: null, message: null });
  const [profilePending, setProfilePending] = useState(false);
  const [passwordPending, setPasswordPending] = useState(false);
  const [profileImageUrl, setProfileImageUrl] = useState(session?.user?.image ?? "");
  const [address, setAddress] = useState("");
  const [phone, setPhone] = useState("");
  const [uploadingImage, setUploadingImage] = useState(false);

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

  return (
    <div className="space-y-8">
      <div>
        <h1 className="text-3xl md:text-4xl font-heading font-bold text-secondary leading-tight mb-2">
          Settings
        </h1>
        <p className="text-muted-foreground text-lg">
          Update your profile and password.
        </p>
      </div>

      <div className="max-w-xl mx-auto">
        <Tabs defaultValue="profile" className="w-full">
          <TabsList className="w-full grid grid-cols-2 border-b border-border rounded-none bg-transparent p-0 h-auto">
            <TabsTrigger value="profile" className="rounded-none border-b-2 border-transparent data-[state=active]:border-primary data-[state=active]:bg-transparent data-[state=active]:shadow-none gap-2">
              <User className="w-4 h-4" />
              Profile
            </TabsTrigger>
            <TabsTrigger value="password" className="rounded-none border-b-2 border-transparent data-[state=active]:border-primary data-[state=active]:bg-transparent data-[state=active]:shadow-none gap-2">
              <Lock className="w-4 h-4" />
              Password
            </TabsTrigger>
          </TabsList>
          <TabsContent value="profile">
            <Card className="border-border bg-white overflow-hidden">
              <CardContent className="p-6 md:p-8">
                <form onSubmit={handleProfileSubmit} className="space-y-5">
                  <div className="space-y-2">
                    <Label>Profile image</Label>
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
                    <Label htmlFor="name">Name</Label>
                    <Input
                      id="name"
                      name="name"
                      type="text"
                      defaultValue={session?.user?.name ?? ""}
                      placeholder="Your name"
                    />
                  </div>
                  <div className="space-y-2">
                    <Label htmlFor="email">Email</Label>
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
                    <Label htmlFor="phone">Phone</Label>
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
                    <Label htmlFor="address">Address</Label>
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
                    <p className={cn("text-sm", profileStatus.type === "error" ? "text-destructive" : "text-green-600")}>
                      {profileStatus.message}
                    </p>
                  )}
                  <Button type="submit" disabled={profilePending} className="bg-primary hover:bg-primary/90">
                    {profilePending ? <><Loader2 className="w-4 h-4 animate-spin" /> Saving…</> : "Save profile"}
                  </Button>
                </form>
              </CardContent>
            </Card>
          </TabsContent>
          <TabsContent value="password">
            <Card className="border-border bg-white overflow-hidden">
              <CardContent className="p-6 md:p-8">
                <form onSubmit={handlePasswordSubmit} className="space-y-5">
                  <div className="space-y-2">
                    <Label htmlFor="currentPassword">Current password</Label>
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
                    <Label htmlFor="newPassword">New password</Label>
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
                    <Label htmlFor="confirmPassword">Confirm new password</Label>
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
                    <p className={cn("text-sm", passwordStatus.type === "error" ? "text-destructive" : "text-green-600")}>
                      {passwordStatus.message}
                    </p>
                  )}
                  <Button type="submit" disabled={passwordPending} className="bg-primary hover:bg-primary/90">
                    {passwordPending ? <><Loader2 className="w-4 h-4 animate-spin" /> Updating…</> : "Update password"}
                  </Button>
                </form>
              </CardContent>
            </Card>
          </TabsContent>
        </Tabs>
      </div>
    </div>
  );
}
