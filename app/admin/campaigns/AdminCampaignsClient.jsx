"use client";

import { useState, useEffect } from "react";
import Link from "next/link";
import Image from "next/image";
import { useSearchParams } from "next/navigation";
import { Card, CardContent } from "@/components/ui/card";
import { Badge } from "@/components/ui/badge";
import { Button } from "@/components/ui/button";
import { Progress } from "@/components/ui/progress";
import { Pencil, BarChart3, MoreHorizontal, Clock, AlertTriangle, DollarSign, Rocket, Heart, TrendingUp } from "lucide-react";
import {
  DropdownMenu,
  DropdownMenuContent,
  DropdownMenuItem,
  DropdownMenuTrigger,
} from "@/components/ui/dropdown-menu";

export function AdminCampaignsClient() {
  const searchParams = useSearchParams();
  const q = searchParams.get("q") ?? "";
  const tabParam = searchParams.get("tab") || "active";
  const tab = ["active", "planned", "completed"].includes(tabParam) ? tabParam : "active";

  const [analytics, setAnalytics] = useState(null);
  const [campaigns, setCampaigns] = useState([]);
  const [loading, setLoading] = useState(true);

  useEffect(() => {
    let cancelled = false;
    async function fetchData() {
      setLoading(true);
      try {
        const [analyticsRes, campaignsRes] = await Promise.all([
          fetch("/api/admin/analytics"),
          fetch(`/api/admin/campaigns?tab=${tab}&search=${encodeURIComponent(q)}`),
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
  }, [tab, q]);

  const counts = {
    active: analytics?.activeCampaigns ?? 0,
    planned: analytics?.plannedCampaigns ?? 0,
    completed: analytics?.completedCampaigns ?? 0,
  };

  return (
    <div className="space-y-8">
      {analytics && (
        <div className="grid gap-4 md:grid-cols-3">
          <Card className="border border-border bg-white shadow-sm rounded-xl overflow-hidden">
            <CardContent className="p-6 flex items-start gap-4">
              <div className="rounded-lg bg-primary p-3 shrink-0">
                <DollarSign className="w-6 h-6 text-primary-foreground" />
              </div>
              <div className="min-w-0 flex-1">
                <p className="text-sm font-medium text-muted-foreground">Total Funds Raised</p>
                <p className="text-2xl font-heading font-bold text-secondary mt-0.5">
                  ${Number(analytics.totalRaised).toLocaleString("en-US", { minimumFractionDigits: 2 })}
                </p>
                {analytics.percentChangeFromLastMonth != null && (
                  <p className={analytics.percentChangeFromLastMonth >= 0 ? "text-sm text-green-600 mt-1 flex items-center gap-1" : "text-sm text-destructive mt-1"}>
                    {analytics.percentChangeFromLastMonth >= 0 && <TrendingUp className="w-4 h-4" />}
                    {analytics.percentChangeFromLastMonth >= 0 ? "+" : ""}{analytics.percentChangeFromLastMonth}% from last month
                  </p>
                )}
              </div>
            </CardContent>
          </Card>
          <Card className="border border-border bg-white shadow-sm rounded-xl overflow-hidden">
            <CardContent className="p-6 flex items-start gap-4">
              <div className="rounded-lg bg-emerald-500 p-3 shrink-0">
                <Rocket className="w-6 h-6 text-white" />
              </div>
              <div className="min-w-0 flex-1">
                <p className="text-sm font-medium text-muted-foreground">Active Campaigns</p>
                <p className="text-2xl font-heading font-bold text-secondary mt-0.5">{counts.active}</p>
                {analytics.endingThisWeek > 0 && (
                  <p className="text-sm text-primary mt-1">{analytics.endingThisWeek} Ending this week</p>
                )}
              </div>
            </CardContent>
          </Card>
          <Card className="border border-border bg-white shadow-sm rounded-xl overflow-hidden">
            <CardContent className="p-6 flex items-start gap-4">
              <div className="rounded-lg bg-blue-500 p-3 shrink-0">
                <Heart className="w-6 h-6 text-white" />
              </div>
              <div className="min-w-0 flex-1">
                <p className="text-sm font-medium text-muted-foreground">Active Donors</p>
                <p className="text-2xl font-heading font-bold text-secondary mt-0.5">{analytics.activeDonors}</p>
                {analytics.newDonorsToday > 0 && (
                  <p className="text-sm text-blue-600 mt-1">{analytics.newDonorsToday} new today</p>
                )}
              </div>
            </CardContent>
          </Card>
        </div>
      )}

      <div className="space-y-4">
        <div className="flex flex-wrap items-center gap-2 border-b border-border">
          {(["active", "planned", "completed"]).map((t) => {
            const params = new URLSearchParams(searchParams.toString());
            if (t === "active") params.delete("tab");
            else params.set("tab", t);
            const href = `/admin/campaigns${params.toString() ? `?${params.toString()}` : ""}`;
            return (
              <Link
                key={t}
                href={href}
                className={`px-4 py-2 text-sm font-medium border-b-2 transition-colors ${
                  tab === t ? "border-primary text-primary" : "border-transparent text-muted-foreground hover:text-secondary"
                }`}
              >
                {t.charAt(0).toUpperCase() + t.slice(1)} ({counts[t]})
              </Link>
            );
          })}
        </div>

        {loading ? (
          <div className="py-12 text-center text-muted-foreground">Loading…</div>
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
              <Card key={c._id} className="border border-border bg-white shadow-sm rounded-xl overflow-hidden flex flex-col">
                <div className="relative aspect-video bg-muted">
                  {c.image ? (
                    <Image src={c.image} alt={c.alt || c.title} fill className="object-cover" sizes="(max-width: 768px) 100vw, 33vw" />
                  ) : null}
                  {tab === "active" && (
                    <Badge className="absolute top-3 right-3 bg-emerald-600 text-white border-0 text-xs font-semibold px-2 py-0.5">
                      ACTIVE
                    </Badge>
                  )}
                </div>
                <CardContent className="p-5 flex-1 flex flex-col">
                  <h3 className="font-heading font-bold text-secondary leading-tight text-lg">{c.title}</h3>
                  <p className="text-sm text-muted-foreground mt-0.5 line-clamp-1">{c.category}</p>
                  <p className="text-xs text-muted-foreground mt-1 line-clamp-2">{c.description}</p>
                  <div className="mt-4 space-y-2">
                    <p className="text-sm font-bold text-secondary">
                      Raised: ${Number(c.raised).toLocaleString("en-US", { minimumFractionDigits: 2 })}
                    </p>
                    <Progress value={c.percent} className="h-2 [&>div]:bg-primary" />
                    <div className="flex justify-between text-sm text-muted-foreground">
                      <span>Target: ${Number(c.goal).toLocaleString("en-US", { minimumFractionDigits: 2 })}</span>
                      {c.daysLeft != null && (
                        <span className={c.daysLeft <= 7 ? "text-destructive flex items-center gap-1 font-medium" : "flex items-center gap-1"}>
                          {c.daysLeft <= 7 && <AlertTriangle className="h-3.5 w-3.5" />}
                          <Clock className="h-3.5 w-3.5" />
                          {c.daysLeft} days left
                        </span>
                      )}
                    </div>
                  </div>
                  <div className="mt-4 flex items-center justify-between gap-2 pt-2 border-t border-border">
                    <div className="flex items-center gap-1 text-muted-foreground text-xs" />
                    <div className="flex items-center gap-1">
                      <Button variant="ghost" size="icon" asChild className="h-8 w-8 rounded-full">
                        <Link href={`/admin/campaigns/${c._id}/edit`} aria-label="Edit campaign">
                          <Pencil className="h-4 w-4" />
                        </Link>
                      </Button>
                      <Button variant="ghost" size="icon" className="h-8 w-8 rounded-full" aria-label="Analytics">
                        <BarChart3 className="h-4 w-4" />
                      </Button>
                      <DropdownMenu>
                        <DropdownMenuTrigger asChild>
                          <Button variant="ghost" size="icon" className="h-8 w-8 rounded-full" aria-label="More options">
                            <MoreHorizontal className="h-4 w-4" />
                          </Button>
                        </DropdownMenuTrigger>
                        <DropdownMenuContent align="end">
                          <DropdownMenuItem asChild>
                            <Link href={`/admin/campaigns/${c._id}/edit`}>Edit</Link>
                          </DropdownMenuItem>
                          <DropdownMenuItem asChild>
                            <Link href={`/donations/${c._id}`} target="_blank" rel="noopener noreferrer">
                              View on site
                            </Link>
                          </DropdownMenuItem>
                        </DropdownMenuContent>
                      </DropdownMenu>
                    </div>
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
