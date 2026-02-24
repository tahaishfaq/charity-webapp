"use client";

import { useState, useEffect } from "react";
import Link from "next/link";
import Image from "next/image";
import { useSearchParams } from "next/navigation";
import { Card, CardContent } from "@/components/ui/card";
import { Badge } from "@/components/ui/badge";
import { Button } from "@/components/ui/button";
import { Input } from "@/components/ui/input";
import { Progress } from "@/components/ui/progress";
import { Pencil, Trash2, MoreHorizontal, Clock, AlertTriangle, DollarSign, Rocket, Heart, TrendingUp, ChevronDown, Check, Search, Plus, Loader2, Users } from "lucide-react";
import { Skeleton } from "@/components/ui/skeleton";
import { StatsCard, StatsCardSkeleton } from "@/components/admin/StatsCard";
import {
  DropdownMenu,
  DropdownMenuContent,
  DropdownMenuItem,
  DropdownMenuTrigger,
  DropdownMenuSeparator,
} from "@/components/ui/dropdown-menu";
import { toast } from "sonner";
import { cn } from "@/lib/utils";


const SORT_OPTIONS = [
  { id: "newest", label: "Newest first" },
  { id: "oldest", label: "Oldest first" },
  { id: "goal_high", label: "Goal (High to Low)" },
  { id: "goal_low", label: "Goal (Low to High)" },
  { id: "raised_high", label: "Raised (High to Low)" },
  { id: "raised_low", label: "Raised (Low to High)" },
];

export function AdminCampaignsClient() {
  const searchParams = useSearchParams();
  const q = searchParams.get("q") ?? "";
  const tabParam = searchParams.get("tab") || "active";
  const sortParam = searchParams.get("sort") || "newest";
  const tab = ["active", "planned", "completed"].includes(tabParam) ? tabParam : "active";

  const [analytics, setAnalytics] = useState(null);
  const [campaigns, setCampaigns] = useState([]);
  const [loading, setLoading] = useState(true);
  const [deletingId, setDeletingId] = useState(null);

  useEffect(() => {
    let cancelled = false;
    async function fetchData() {
      setLoading(true);
      try {
        const [analyticsRes, campaignsRes] = await Promise.all([
          fetch("/api/admin/campaigns/stats"),
          fetch(`/api/admin/campaigns?tab=${tab}&search=${encodeURIComponent(q)}&sort=${sortParam}`),
        ]);
        if (cancelled) return;
        if (analyticsRes.ok) {
          const a = await analyticsRes.json();
          setAnalytics(a);
        }
        if (campaignsRes.ok) {
          const c = await campaignsRes.json();
          setCampaigns(c);
        }
      } catch (e) {
        if (!cancelled) setCampaigns([]);
      } finally {
        if (!cancelled) setLoading(false);
      }
    }
    fetchData();
    return () => { cancelled = true; };
  }, [tab, q, sortParam]);

  const handleDelete = async (id) => {
    if (!confirm("Are you sure you want to delete this campaign? This action cannot be undone.")) return;
    setDeletingId(id);
    try {
      const res = await fetch(`/api/admin/campaigns/${id}`, { method: "DELETE" });
      if (res.ok) {
        toast.success("Campaign deleted successfully");
        setCampaigns(prev => prev.filter(c => c._id !== id));
      } else {
        const data = await res.json();
        toast.error(data.error || "Failed to delete campaign");
      }
    } catch (e) {
      toast.error("An error occurred while deleting");
    } finally {
      setDeletingId(null);
    }
  };

  const handleSort = (id) => {
    const params = new URLSearchParams(searchParams.toString());
    params.set("sort", id);
    window.history.pushState(null, "", `?${params.toString()}`);
    // No need to manually trigger fetch, as sortParam is in useEffect dependency array
    // Wait, searchParams in Next.js might not trigger re-render if updated via history.pushState
    // Best to use router.push, but since I'm in a client component, I can just use force refresh if needed or better, handle params state.
    // For now I'll assume it works if I use router or if the component re-renders. 
    // Actually, I'll use a local state for sort to be sure or just router.
  };

  // Re-fetch using router to handle URL changes properly in Next.js
  const router = (require("next/navigation")).useRouter();
  const updateParams = (updates) => {
    const params = new URLSearchParams(searchParams.toString());
    Object.entries(updates).forEach(([k, v]) => {
      if (v) params.set(k, v);
      else params.delete(k);
    });
    router.push(`/admin/campaigns?${params.toString()}`);
  };

  const counts = {
    active: analytics?.activeCampaigns ?? 0,
    planned: analytics?.plannedCampaigns ?? 0,
    completed: analytics?.completedCampaigns ?? 0,
  };

  const activeSortLabel = SORT_OPTIONS.find(o => o.id === sortParam)?.label || "Newest";

  return (
    <div className="space-y-8">
      <div className="grid gap-6 sm:grid-cols-2 lg:grid-cols-3">
        {loading ? (
          [...Array(3)].map((_, i) => <StatsCardSkeleton key={i} />)
        ) : (
          <>
            <StatsCard
              label="Total Funds Raised"
              value={`$${Number(analytics?.totalRaised || 0).toLocaleString("en-US", { minimumFractionDigits: 0 })}`}
              change={analytics?.percentChangeFromLastMonth != null ? `${analytics.percentChangeFromLastMonth}% from last month` : null}
              icon={DollarSign}
              color="bg-[#FFF1F1]"
              iconColor="text-primary"
              trend={analytics?.percentChangeFromLastMonth >= 0 ? "up" : "down"}
            />
            <StatsCard
              label="Active Campaigns"
              value={String(counts.active)}
              subValue={analytics?.endingThisWeek > 0 ? `${analytics.endingThisWeek} Ending this week` : null}
              icon={Rocket}
              color="bg-[#ECFDF3]"
              iconColor="text-[#12B76A]"
            />
            <StatsCard
              label="Active Donors"
              value={String(analytics?.activeDonors || 0)}
              change={analytics?.newDonorsToday > 0 ? `${analytics.newDonorsToday} new today` : null}
              icon={Heart}
              color="bg-[#EFF8FF]"
              iconColor="text-[#0086C9]"
              trend="up"
            />
          </>
        )}
      </div>

      <div className="flex flex-col md:flex-row md:items-center justify-between gap-4">
        <div className="relative flex-1 md:w-80">
          <Search className="absolute left-3 top-1/2 -translate-y-1/2 w-4 h-4 text-[#667085]" />
          <Input
            placeholder="Search campaigns..."
            className="pl-10 h-11 bg-white border-slate-200 rounded-xl"
            value={q}
            onChange={(e) => updateParams({ q: e.target.value })}
          />
        </div>
        <Button asChild className="h-11 bg-primary hover:bg-primary/90 text-white font-bold rounded-xl px-6 flex items-center gap-2">
          <Link href="/admin/campaigns/new">
            <Plus className="w-5 h-5" />
            Create New Campaign
          </Link>
        </Button>
      </div>

      <div className="space-y-6">
        <div className="flex flex-wrap items-center justify-between gap-4 pt-4 border-b border-slate-100">
          <div className="flex items-center">
            {(["active", "planned", "completed"]).map((t) => {
              const active = tab === t;
              return (
                <button
                  key={t}
                  onClick={() => updateParams({ tab: t === "active" ? "" : t })}
                  className={`px-5 py-3 text-sm font-bold border-b-2 transition-all relative ${active ? "border-primary text-primary" : "border-transparent text-[#667085] hover:text-[#101828]"
                    }`}
                >
                  {t.charAt(0).toUpperCase() + t.slice(1)} ({counts[t]})
                </button>
              );
            })}
          </div>
          <div className="flex items-center gap-2 mb-2">
            <DropdownMenu>
              <DropdownMenuTrigger asChild>
                <Button variant="outline" size="sm" className="rounded-lg h-9 font-semibold text-[#344054] border-slate-200 shadow-xs flex items-center gap-2">
                  <TrendingUp className="w-4 h-4" />
                  Sort by: {activeSortLabel}
                  <ChevronDown className="w-4 h-4 ml-1 opacity-50" />
                </Button>
              </DropdownMenuTrigger>
              <DropdownMenuContent align="end" className="w-[200px] rounded-xl">
                {SORT_OPTIONS.map((option) => (
                  <DropdownMenuItem
                    key={option.id}
                    className="flex items-center justify-between rounded-lg m-1 cursor-pointer font-medium"
                    onClick={() => updateParams({ sort: option.id })}
                  >
                    {option.label}
                    {sortParam === option.id && <Check className="w-4 h-4 text-primary" />}
                  </DropdownMenuItem>
                ))}
              </DropdownMenuContent>
            </DropdownMenu>
          </div>
        </div>

        {loading ? (
          <div className="grid gap-6 sm:grid-cols-2 lg:grid-cols-3">
            {[...Array(6)].map((_, i) => (
              <Card key={i} className="border-slate-100 bg-white shadow-sm rounded-2xl overflow-hidden flex flex-col">
                <Skeleton className="aspect-[16/9] w-full" />
                <CardContent className="p-6 flex-1 flex flex-col space-y-4">
                  <div className="space-y-2">
                    <Skeleton className="h-6 w-3/4" />
                    <Skeleton className="h-4 w-1/4" />
                  </div>
                  <div className="flex justify-between items-end pt-2">
                    <div className="space-y-2">
                      <Skeleton className="h-4 w-24" />
                      <Skeleton className="h-3 w-32" />
                    </div>
                    <Skeleton className="h-6 w-12" />
                  </div>
                  <Skeleton className="h-2.5 w-full rounded-full" />
                  <div className="mt-auto flex items-center justify-end gap-2 pt-6 border-t border-slate-50">
                    <Skeleton className="h-9 w-9 rounded-xl" />
                    <Skeleton className="h-9 w-9 rounded-xl" />
                    <Skeleton className="h-9 w-9 rounded-xl" />
                  </div>
                </CardContent>
              </Card>
            ))}
          </div>
        ) : campaigns.length === 0 ? (
          <Card className="border-border bg-white">
            <CardContent className="p-8 md:p-12 text-center">
              <p className="text-muted-foreground">
                {q ? "No campaigns match your search." : "No campaigns in this tab yet."}
              </p>
            </CardContent>
          </Card>
        ) : (
          <div className="grid gap-6 sm:grid-cols-2 lg:grid-cols-3">
            {campaigns.map((c) => (
              <Card key={c._id} className="group border-slate-100 bg-white shadow-sm rounded-2xl overflow-hidden flex flex-col transition-all duration-300 hover:shadow-xl hover:translate-y-[-4px]">
                <div className="relative aspect-[16/9] bg-slate-100 overflow-hidden">
                  {c.image ? (
                    <Image
                      src={c.image}
                      alt={c.alt || c.title}
                      fill
                      className="object-cover transition-transform duration-500 group-hover:scale-110"
                      sizes="(max-width: 768px) 100vw, 33vw"
                    />
                  ) : null}
                  <div className="absolute inset-x-0 bottom-0 h-2/3 bg-gradient-to-t from-black/60 to-transparent" />
                  <div className="absolute bottom-4 left-5 right-5">
                    <h3 className="font-bold text-white leading-tight text-xl">{c.title}</h3>
                    <p className="text-white/80 text-xs font-medium mt-1 uppercase tracking-wide">{c.category}</p>
                  </div>
                  {tab === "active" && (
                    <Badge className="absolute top-4 right-5 bg-[#12B76A] text-white border-0 text-[10px] font-bold px-2 py-0.5 rounded-md tracking-wider">
                      ACTIVE
                    </Badge>
                  )}
                </div>
                <CardContent className="p-6 flex-1 flex flex-col">
                  <div className="space-y-4 flex-1">
                    <div className="flex justify-between items-end">
                      <div className="space-y-0.5">
                        <p className="text-sm font-bold text-[#101828]">
                          Raised: <span className="text-primary">${Number(c.raised).toLocaleString("en-US", { minimumFractionDigits: 0 })}</span>
                        </p>
                        <p className="text-xs text-[#667085] font-medium tracking-tight">
                          Target: ${Number(c.goal).toLocaleString("en-US", { minimumFractionDigits: 0 })}
                        </p>
                      </div>
                      <span className="text-lg font-bold text-primary">{c.percent < 1 && c.percent > 0 ? c.percent.toFixed(1) : Math.round(c.percent)}%</span>
                    </div>

                    <Progress value={c.percent} className="h-2.5 bg-[#F2F4F7] [&>div]:bg-primary overflow-hidden rounded-full" />

                    <div className="flex items-center justify-end pt-1">
                      {c.daysLeft != null && (
                        <span className={cn(
                          "flex items-center gap-1.5 text-xs font-semibold",
                          c.daysLeft <= 7 ? "text-primary" : "text-[#667085]"
                        )}>
                          {c.daysLeft <= 7 && <AlertTriangle className="h-3.5 w-3.5" />}
                          <Clock className="h-3.5 w-3.5" />
                          {c.daysLeft} days left
                        </span>
                      )}
                    </div>
                  </div>

                  <div className="mt-6 flex items-center justify-end gap-2 pt-4 border-t border-slate-100">
                    <Button variant="ghost" size="icon" asChild className="h-9 w-9 rounded-xl hover:bg-slate-50 hover:text-primary transition-all">
                      <Link href={`/admin/campaigns/${c._id}/edit`} aria-label="Edit campaign">
                        <Pencil className="h-4 w-4" />
                      </Link>
                    </Button>
                    <Button
                      variant="ghost"
                      size="icon"
                      onClick={() => handleDelete(c._id)}
                      disabled={deletingId === c._id}
                      className="h-9 w-9 rounded-xl hover:bg-[#FFF1F1] hover:text-primary transition-all text-[#667085]"
                      aria-label="Delete campaign"
                    >
                      {deletingId === c._id ? <Loader2 className="h-4 w-4 animate-spin" /> : <Trash2 className="h-4 w-4" />}
                    </Button>
                    <DropdownMenu>
                      <DropdownMenuTrigger asChild>
                        <Button variant="ghost" size="icon" className="h-9 w-9 rounded-xl hover:bg-slate-50 hover:text-primary transition-all" aria-label="More options">
                          <MoreHorizontal className="h-4 w-4" />
                        </Button>
                      </DropdownMenuTrigger>
                      <DropdownMenuContent align="end" className="rounded-xl mt-1">
                        <DropdownMenuItem asChild className="rounded-lg m-1">
                          <Link href={`/admin/campaigns/${c._id}/edit`} className="font-medium">Edit</Link>
                        </DropdownMenuItem>
                        <DropdownMenuItem asChild className="rounded-lg m-1">
                          <Link href={`/donations/${c._id}`} target="_blank" rel="noopener noreferrer" className="font-medium">
                            View on site
                          </Link>
                        </DropdownMenuItem>
                        <DropdownMenuSeparator />
                        <DropdownMenuItem
                          onClick={() => handleDelete(c._id)}
                          className="rounded-lg m-1 text-primary font-medium focus:bg-[#FFF1F1] focus:text-primary"
                        >
                          Delete
                        </DropdownMenuItem>
                      </DropdownMenuContent>
                    </DropdownMenu>
                  </div>
                </CardContent>
              </Card>
            ))}
          </div>
        )}
      </div>
    </div>
  );
}
