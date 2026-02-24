"use client";

import { useState, useEffect } from "react";
import { useSearchParams, useRouter } from "next/navigation";
import { Card, CardContent } from "@/components/ui/card";
import { Badge } from "@/components/ui/badge";
import { Button } from "@/components/ui/button";
import { Input } from "@/components/ui/input";
import { Label } from "@/components/ui/label";
import { Skeleton } from "@/components/ui/skeleton";
import { StatsCard, StatsCardSkeleton } from "@/components/admin/StatsCard";
import {
  Dialog,
  DialogContent,
  DialogDescription,
  DialogFooter,
  DialogHeader,
  DialogTitle,
} from "@/components/ui/dialog";
import {
  Users, Loader2, ShieldCheck, User, Search,
  Filter, MessageSquare, Plus, MoreVertical, CheckCircle2,
  Clock, Globe, ChevronLeft, ChevronRight
} from "lucide-react";
import { toast } from "sonner";
import { cn } from "@/lib/utils";
import { Avatar, AvatarFallback, AvatarImage } from "@/components/ui/avatar";

export function AdminUsersClient({ initialUsers }) {
  const [users, setUsers] = useState(initialUsers || []);
  const [analytics, setAnalytics] = useState(null);
  const [search, setSearch] = useState("");
  const [editingUser, setEditingUser] = useState(null);
  const [editForm, setEditForm] = useState({ name: "", email: "", role: "" });
  const [isSaving, setIsSaving] = useState(false);
  const [loading, setLoading] = useState(!initialUsers);

  useEffect(() => {
    async function loadData() {
      try {
        const [analyticsRes, usersRes] = await Promise.all([
          fetch("/api/admin/users/stats"),
          fetch("/api/admin/users")
        ]);

        if (analyticsRes.ok) setAnalytics(await analyticsRes.json());
        if (usersRes.ok) {
          const data = await usersRes.json();
          setUsers(data.users);
        }
      } catch (e) {
        console.error("Failed to load users data:", e);
      } finally {
        setLoading(false);
      }
    }
    loadData();
  }, []);

  const filtered = users.filter(u => {
    return !search || u.name?.toLowerCase().includes(search.toLowerCase()) || u.email?.toLowerCase().includes(search.toLowerCase());
  });

  const stats = [
    { label: "Total Volunteers", value: String(users.length), change: "+12% this month", icon: Users, color: "bg-[#ECFDF3]", iconColor: "text-[#12B76A]" },
    { label: "Pending Apps", value: String(users.filter(u => u.role === "donor").length), subValue: `${users.filter(u => u.role === "donor").length} needs review`, icon: Clock, color: "bg-[#FFF9F2]", iconColor: "text-[#F79009]" },
    { label: "Project Coverage", value: analytics?.projectCoverage || "88%", change: "No change from last week", icon: Globe, color: "bg-[#EFF8FF]", iconColor: "text-[#0086C9]" },
  ];

  const handleEdit = (user) => {
    setEditingUser(user);
    setEditForm({ name: user.name || "", email: user.email || "", role: user.role || "donor" });
  };

  async function saveUser() {
    if (!editingUser) return;
    setIsSaving(true);
    try {
      const res = await fetch(`/api/admin/users/${editingUser._id}`, {
        method: "PATCH",
        headers: { "Content-Type": "application/json" },
        body: JSON.stringify(editForm),
      });
      if (res.ok) {
        const { user: updatedUser } = await res.json();
        setUsers(prev => prev.map(u => u._id === updatedUser._id ? updatedUser : u));
        toast.success("User updated successfully");
        setEditingUser(null);
      } else {
        toast.error("Failed to update user");
      }
    } catch (e) {
      toast.error("An error occurred");
    } finally {
      setIsSaving(false);
    }
  }



  return (
    <div className="space-y-8 pb-10">
      {/* Stats Cards Row */}
      <div className="grid gap-6 sm:grid-cols-2 lg:grid-cols-3">
        {loading ? (
          [...Array(3)].map((_, i) => <StatsCardSkeleton key={i} />)
        ) : (
          stats.map((s, i) => (
            <StatsCard
              key={i}
              label={s.label}
              value={s.value}
              subValue={s.subValue}
              change={s.change}
              icon={s.icon}
              color={s.color}
              iconColor={s.iconColor}
              trend={s.change?.includes("+") ? "up" : null}
            />
          ))
        )}
      </div>

      <div className="flex flex-col md:flex-row md:items-center justify-between gap-4">
        <div className="relative flex-1 md:w-80">
          <Search className="absolute left-3 top-1/2 -translate-y-1/2 w-4 h-4 text-[#667085]" />
          <Input
            placeholder="Search volunteers..."
            className="pl-10 h-11 bg-white border-slate-200 rounded-xl"
            value={search}
            onChange={(e) => setSearch(e.target.value)}
          />
        </div>
      </div>

      {/* Volunteer Table */}
      <Card className="border-slate-100 bg-white shadow-sm rounded-3xl overflow-hidden">
        <div className="overflow-x-auto">
          <table className="w-full text-left border-collapse">
            <thead>
              <tr className="bg-[#F9FAFB]">
                <th className="px-8 py-5 w-12">
                  <input type="checkbox" className="rounded border-slate-300" />
                </th>
                <th className="px-8 py-5 text-[10px] font-bold text-[#667085] uppercase tracking-wider">Volunteer</th>
                <th className="px-8 py-5 text-[10px] font-bold text-[#667085] uppercase tracking-wider">Status</th>
                <th className="px-8 py-5 text-[10px] font-bold text-[#667085] uppercase tracking-wider">Contact</th>
                <th className="px-8 py-5 text-[10px] font-bold text-[#667085] uppercase tracking-wider">Assigned Projects</th>
                <th className="px-8 py-5 text-[10px] font-bold text-[#667085] uppercase tracking-wider text-right">Actions</th>
              </tr>
            </thead>
            <tbody className="divide-y divide-slate-100">
              {loading ? (
                [...Array(5)].map((_, i) => (
                  <tr key={i}>
                    <td className="px-8 py-6"><Skeleton className="h-4 w-4" /></td>
                    <td className="px-8 py-6">
                      <div className="flex items-center gap-4">
                        <Skeleton className="h-12 w-12 rounded-full" />
                        <div className="space-y-2">
                          <Skeleton className="h-4 w-24" />
                          <Skeleton className="h-3 w-32" />
                        </div>
                      </div>
                    </td>
                    <td className="px-8 py-6"><Skeleton className="h-6 w-16 rounded-md" /></td>
                    <td className="px-8 py-6"><Skeleton className="h-4 w-32" /></td>
                    <td className="px-8 py-6">
                      <div className="flex gap-2">
                        <Skeleton className="h-5 w-16 rounded" />
                        <Skeleton className="h-5 w-16 rounded" />
                      </div>
                    </td>
                    <td className="px-8 py-6 text-right"><Skeleton className="h-4 w-12 ml-auto" /></td>
                  </tr>
                ))
              ) : filtered.length === 0 ? (
                <tr>
                  <td colSpan={6} className="px-8 py-20 text-center text-muted-foreground font-medium">
                    No volunteers found matching your criteria.
                  </td>
                </tr>
              ) : (
                filtered.map((u) => (
                  <tr key={u._id} className="group hover:bg-slate-50/50 transition-all">
                    <td className="px-8 py-6">
                      <input type="checkbox" className="rounded border-slate-300" />
                    </td>
                    <td className="px-8 py-6">
                      <div className="flex items-center gap-4">
                        <Avatar className="h-12 w-12 border-2 border-slate-50">
                          {u.image && <AvatarImage src={u.image} className="object-cover" />}
                          <AvatarFallback className="bg-[#E4D0C2] text-white font-bold text-sm">
                            {(u.name || "?")[0]}
                          </AvatarFallback>
                        </Avatar>
                        <div>
                          <p className="text-sm font-bold text-[#101828]">{u.name || "Sarah Jenkins"}</p>
                          <p className="text-xs text-[#667085]">Joined {new Date(u.createdAt).toLocaleDateString("en-US", { month: "long", year: "numeric" })}</p>
                        </div>
                      </div>
                    </td>
                    <td className="px-8 py-6">
                      <span className={cn(
                        "px-2.5 py-1 rounded-md text-[10px] font-bold uppercase tracking-wider",
                        u.role === "admin" ? "bg-[#ECFDF3] text-[#12B76A]" : "bg-[#F2F4F7] text-[#667085]"
                      )}>
                        {u.role === "admin" ? "Active" : "Pending"}
                      </span>
                    </td>
                    <td className="px-8 py-6 text-sm font-medium text-[#667085] truncate max-w-[200px]">{u.email}</td>
                    <td className="px-8 py-6">
                      <div className="flex flex-wrap gap-2">
                        {u.role === "admin" ? (
                          <>
                            <span className="px-2 py-1 rounded-md bg-[#F2F4F7] text-[#344054] text-[10px] font-medium">Youth Mentoring</span>
                            <span className="px-2 py-1 rounded-md bg-[#F2F4F7] text-[#344054] text-[10px] font-medium">Food Bank</span>
                          </>
                        ) : (
                          <span className="text-[10px] font-medium text-[#98A2B3]">Unassigned</span>
                        )}
                      </div>
                    </td>
                    <td className="px-8 py-6 text-right">
                      <button
                        onClick={() => handleEdit(u)}
                        className="text-sm font-bold text-primary hover:underline"
                      >
                        Edit
                      </button>
                    </td>
                  </tr>
                ))
              )}
            </tbody>
          </table>
        </div>
        <div className="p-8 border-t border-slate-100 flex items-center justify-between">
          <p className="text-sm text-[#667085] font-medium">Showing 1 to {filtered.length} of {users.length} results</p>
          <div className="flex items-center gap-3">
            <Button variant="ghost" className="h-10 px-5 border border-slate-200 rounded-xl text-sm font-bold text-[#344054]">Previous</Button>
            <Button variant="ghost" className="h-10 px-5 border border-slate-200 rounded-xl text-sm font-bold text-[#344054]">Next</Button>
          </div>
        </div>
      </Card>

      <Dialog open={!!editingUser} onOpenChange={(open) => !open && setEditingUser(null)}>
        <DialogContent className="sm:max-w-[425px] rounded-3xl">
          <DialogHeader>
            <DialogTitle className="text-xl font-bold">Edit Volunteer Details</DialogTitle>
            <DialogDescription className="text-[#667085]">
              Make changes to the volunteer&apos;s information here. Click save when you&apos;re done.
            </DialogDescription>
          </DialogHeader>
          <div className="space-y-6 py-4">
            <div className="space-y-2">
              <Label htmlFor="name" className="text-sm font-bold text-[#344054]">Name</Label>
              <Input
                id="name"
                value={editForm.name}
                onChange={(e) => setEditForm({ ...editForm, name: e.target.value })}
                className="h-11 rounded-xl border-slate-200"
              />
            </div>
            <div className="space-y-2">
              <Label htmlFor="email" className="text-sm font-bold text-[#344054]">Email</Label>
              <Input
                id="email"
                value={editForm.email}
                onChange={(e) => setEditForm({ ...editForm, email: e.target.value })}
                className="h-11 rounded-xl border-slate-200"
              />
            </div>
            <div className="flex items-center justify-between p-4 bg-[#F9FAFB] rounded-2xl">
              <div>
                <p className="text-sm font-bold text-[#344054]">Admin Access</p>
                <p className="text-xs text-[#667085]">Give this user administrative privileges</p>
              </div>
              <button
                type="button"
                onClick={() => setEditForm({ ...editForm, role: editForm.role === "admin" ? "donor" : "admin" })}
                className={cn(
                  "relative inline-flex h-6 w-11 shrink-0 cursor-pointer rounded-full border-2 border-transparent transition-colors duration-200 ease-in-out focus:outline-none",
                  editForm.role === "admin" ? "bg-primary" : "bg-slate-200"
                )}
              >
                <span
                  className={cn(
                    "pointer-events-none inline-block h-5 w-5 transform rounded-full bg-white shadow ring-0 transition duration-200 ease-in-out",
                    editForm.role === "admin" ? "translate-x-5" : "translate-x-0"
                  )}
                />
              </button>
            </div>
          </div>
          <DialogFooter className="gap-3 sm:gap-0">
            <Button variant="outline" onClick={() => setEditingUser(null)} className="h-11 rounded-xl border-slate-200 font-bold">
              Cancel
            </Button>
            <Button onClick={saveUser} disabled={isSaving} className="h-11 rounded-xl bg-primary hover:bg-primary/90 text-white font-bold px-8">
              {isSaving ? <Loader2 className="w-4 h-4 animate-spin mr-2" /> : null}
              Save Changes
            </Button>
          </DialogFooter>
        </DialogContent>
      </Dialog>
    </div>
  );
}
