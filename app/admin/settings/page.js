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
import { useUserStore } from "@/store/userStore";

export default function AdminSettingsPage() {
  const { data: session, update: updateSession } = useSession();
  const { mergeUser } = useUserStore();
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

  return (
    <div className="space-y-8 pb-10">
      <div>
        <h1 className="text-2xl font-bold text-[#101828]">Settings</h1>
        <p className="text-sm text-[#667085] mt-1">Update your admin profile and security preferences.</p>
      </div>

      <div className="max-w-4xl">
        <Tabs defaultValue="profile" className="w-full">
          <TabsList className="bg-transparent border-b border-slate-100 rounded-none w-full justify-start h-auto p-0 gap-8 mb-8">
            <TabsTrigger
              value="profile"
              className="rounded-none border-b-2 border-transparent data-[state=active]:border-primary data-[state=active]:bg-transparent data-[state=active]:shadow-none data-[state=active]:text-primary pb-4 px-0 text-sm font-bold text-[#667085] transition-all"
            >
              <User className="w-4 h-4 mr-2" />
              Profile Settings
            </TabsTrigger>
            <TabsTrigger
              value="password"
              className="rounded-none border-b-2 border-transparent data-[state=active]:border-primary data-[state=active]:bg-transparent data-[state=active]:shadow-none data-[state=active]:text-primary pb-4 px-0 text-sm font-bold text-[#667085] transition-all"
            >
              <Lock className="w-4 h-4 mr-2" />
              Password & Security
            </TabsTrigger>
          </TabsList>

          <TabsContent value="profile" className="focus-visible:outline-none">
            <Card className="border-slate-100 bg-white shadow-sm rounded-3xl overflow-hidden max-w-2xl">
              <CardContent className="p-8">
                <form onSubmit={handleProfileSubmit} className="space-y-6">
                  <div className="space-y-2">
                    <Label htmlFor="name" className="text-xs font-bold text-[#344054] uppercase tracking-wider">Full Name</Label>
                    <Input id="name" name="name" type="text" defaultValue={session?.user?.name ?? ""} placeholder="Your name" className="h-11 bg-[#F9FAFB] border-slate-200 rounded-xl" />
                  </div>
                  <div className="space-y-2">
                    <Label htmlFor="email" className="text-xs font-bold text-[#344054] uppercase tracking-wider">Email Address</Label>
                    <Input id="email" name="email" type="email" required defaultValue={session?.user?.email ?? ""} placeholder="you@example.com" className="h-11 bg-[#F9FAFB] border-slate-200 rounded-xl" />
                  </div>
                  <div className="pt-2">
                    <Button type="submit" disabled={profilePending} className="bg-primary hover:bg-primary/90 text-white font-bold h-11 px-6 rounded-xl shadow-sm shadow-primary/20 transition-all">
                      {profilePending ? <Loader2 className="w-4 h-4 animate-spin mr-2" /> : null}
                      Save Changes
                    </Button>
                  </div>
                </form>
              </CardContent>
            </Card>
          </TabsContent>

          <TabsContent value="password" className="focus-visible:outline-none">
            <Card className="border-slate-100 bg-white shadow-sm rounded-3xl overflow-hidden max-w-2xl">
              <CardContent className="p-8">
                <form onSubmit={handlePasswordSubmit} className="space-y-6">
                  <div className="space-y-2">
                    <Label htmlFor="currentPassword" className="text-xs font-bold text-[#344054] uppercase tracking-wider">Current Password</Label>
                    <Input id="currentPassword" name="currentPassword" type="password" required placeholder="••••••••" autoComplete="current-password" className="h-11 bg-[#F9FAFB] border-slate-200 rounded-xl" />
                  </div>
                  <div className="grid gap-6 md:grid-cols-2">
                    <div className="space-y-2">
                      <Label htmlFor="newPassword" className="text-xs font-bold text-[#344054] uppercase tracking-wider">New Password</Label>
                      <Input id="newPassword" name="newPassword" type="password" required minLength={6} placeholder="••••••••" autoComplete="new-password" className="h-11 bg-[#F9FAFB] border-slate-200 rounded-xl" />
                    </div>
                    <div className="space-y-2">
                      <Label htmlFor="confirmPassword" className="text-xs font-bold text-[#344054] uppercase tracking-wider">Confirm New Password</Label>
                      <Input id="confirmPassword" name="confirmPassword" type="password" required minLength={6} placeholder="••••••••" autoComplete="new-password" className="h-11 bg-[#F9FAFB] border-slate-200 rounded-xl" />
                    </div>
                  </div>
                  <div className="pt-2">
                    <Button type="submit" disabled={passwordPending} className="bg-primary hover:bg-primary/90 text-white font-bold h-11 px-6 rounded-xl shadow-sm shadow-primary/20 transition-all">
                      {passwordPending ? <Loader2 className="w-4 h-4 animate-spin mr-2" /> : null}
                      Update Password
                    </Button>
                  </div>
                </form>
              </CardContent>
            </Card>
          </TabsContent>
        </Tabs>
      </div>
    </div>
  );
}
