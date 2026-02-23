"use client";

import { useState } from "react";
import { useSession } from "next-auth/react";
import { Button } from "@/components/ui/button";
import { Input } from "@/components/ui/input";
import { Label } from "@/components/ui/label";
import { Card, CardContent } from "@/components/ui/card";
import { Tabs, TabsContent, TabsList, TabsTrigger } from "@/components/ui/tabs";
import { updateProfile, updatePassword } from "@/app/dashboard/settings/actions";
import { cn } from "@/lib/utils";
import { User, Lock, Loader2 } from "lucide-react";
import { toast } from "sonner";

export default function AdminSettingsPage() {
  const { data: session, update: updateSession } = useSession();
  const [profileStatus, setProfileStatus] = useState({ type: null, message: null });
  const [passwordStatus, setPasswordStatus] = useState({ type: null, message: null });
  const [profilePending, setProfilePending] = useState(false);
  const [passwordPending, setPasswordPending] = useState(false);

  async function handleProfileSubmit(e) {
    e.preventDefault();
    setProfileStatus({ type: null, message: null });
    setProfilePending(true);
    const formData = new FormData(e.target);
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
          Update your admin profile and password.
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
                    <Label htmlFor="name">Name</Label>
                    <Input id="name" name="name" type="text" defaultValue={session?.user?.name ?? ""} placeholder="Your name" />
                  </div>
                  <div className="space-y-2">
                    <Label htmlFor="email">Email</Label>
                    <Input id="email" name="email" type="email" required defaultValue={session?.user?.email ?? ""} placeholder="you@example.com" />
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
                    <Input id="currentPassword" name="currentPassword" type="password" required placeholder="••••••••" autoComplete="current-password" />
                  </div>
                  <div className="space-y-2">
                    <Label htmlFor="newPassword">New password</Label>
                    <Input id="newPassword" name="newPassword" type="password" required minLength={6} placeholder="••••••••" autoComplete="new-password" />
                  </div>
                  <div className="space-y-2">
                    <Label htmlFor="confirmPassword">Confirm new password</Label>
                    <Input id="confirmPassword" name="confirmPassword" type="password" required minLength={6} placeholder="••••••••" autoComplete="new-password" />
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
