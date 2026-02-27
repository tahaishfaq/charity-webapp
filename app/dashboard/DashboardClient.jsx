"use client";

import { useState, useEffect } from "react";
import Link from "next/link";
import { Card, CardContent } from "@/components/ui/card";
import { Button } from "@/components/ui/button";
import {
  DollarSign,
  Heart,
  Calendar,
  TrendingUp,
  ArrowUpRight,
  ChevronRight,
  Gift,
  Target,
  User,
} from "lucide-react";
import { cn } from "@/lib/utils";
import { StatsCard, StatsCardSkeleton } from "@/components/admin/StatsCard";
import { Skeleton } from "@/components/ui/skeleton";
import {
  ResponsiveContainer,
  LineChart,
  Line,
  XAxis,
  YAxis,
  Tooltip,
  CartesianGrid,
} from "recharts";

function formatAmount(amount, currency = "PKR") {
  if (amount == null || amount === 0) return "—";
  const num = Number(amount);
  if (currency === "USD") return `$${num.toLocaleString("en-US", { minimumFractionDigits: 0, maximumFractionDigits: 0 })}`;
  return `PKR ${num.toLocaleString("en-US", { minimumFractionDigits: 0, maximumFractionDigits: 0 })}`;
}

export function DashboardClient({ user }) {
  const [data, setData] = useState(null);
  const [recentList, setRecentList] = useState(null);
  const [loading, setLoading] = useState(true);
  const [chartLoading, setChartLoading] = useState(true);
  const [recentLoading, setRecentLoading] = useState(true);

  const [chartData, setChartData] = useState(null);

  useEffect(() => {
    async function fetchStats() {
      try {
        const res = await fetch("/api/dashboard/donations/stats");
        if (res.ok) {
          const json = await res.json();
          setData(json);
          setChartData(json.monthlyVolume || []);
        }
      } catch (err) {
        console.error(err);
      } finally {
        setLoading(false);
        setChartLoading(false);
      }
    }
    fetchStats();
  }, []);

  useEffect(() => {
    async function fetchRecent() {
      try {
        const res = await fetch("/api/dashboard/donations/recent");
        if (res.ok) {
          const json = await res.json();
          setRecentList(json.recent || []);
        }
      } catch (err) {
        console.error(err);
      } finally {
        setRecentLoading(false);
      }
    }
    fetchRecent();
  }, []);

  const lastDate = data?.lastDonation?.date
    ? new Date(data.lastDonation.date).toLocaleDateString()
    : "—";
  const lastAmount = data?.lastDonation?.amount != null ? formatAmount(data.lastDonation.amount) : "—";

  const stats = [
    {
      label: "Total donated",
      value: data?.totalAmount != null ? formatAmount(data.totalAmount) : "—",
      change: "All time (completed)",
      icon: DollarSign,
      color: "bg-[#FFF1F1]",
      iconColor: "text-primary",
    },
    {
      label: "Donations",
      value: String(data?.totalCount ?? "—"),
      change: "Total count",
      icon: Heart,
      color: "bg-[#EFF8FF]",
      iconColor: "text-[#0086C9]",
    },
    {
      label: "This year",
      value: data?.yearAmount != null ? formatAmount(data.yearAmount) : "—",
      change: `${data?.yearCount ?? 0} donations`,
      icon: Calendar,
      color: "bg-[#FFF9F2]",
      iconColor: "text-[#F79009]",
    },
    {
      label: "Last donation",
      value: lastDate,
      change: lastAmount !== "—" ? lastAmount : "—",
      icon: TrendingUp,
      color: "bg-[#ECFDF3]",
      iconColor: "text-[#12B76A]",
    },
  ];

  const formatTime = (date) => {
    const now = new Date();
    const past = new Date(date);
    const diff = Math.floor((now - past) / 1000);
    if (diff < 60) return "Just now";
    if (diff < 3600) return `${Math.floor(diff / 60)} mins ago`;
    if (diff < 86400) return `${Math.floor(diff / 3600)} hours ago`;
    return past.toLocaleDateString();
  };

  const recentActivity = (recentList || []).map((a) => ({
    ...a,
    time: formatTime(a.time),
    icon: Gift,
    iconBg: "bg-[#ECFDF3]",
    iconColor: "text-[#12B76A]",
  }));

  return (
    <div className="space-y-8 pb-10">
      {/* Page title - same as admin */}
      <div className="flex flex-col gap-1">
        <h1 className="text-3xl font-bold text-[#101828]">Dashboard</h1>
        <p className="text-sm text-[#667085] mt-0.5">
          Welcome back, {user?.name?.split(" ")[0] || "there"}
        </p>
      </div>

      {/* Stats Grid - same as admin */}
      <div className="grid gap-6 sm:grid-cols-2 lg:grid-cols-4">
        {loading ? (
          [...Array(4)].map((_, i) => <StatsCardSkeleton key={i} />)
        ) : (
          stats.map((s, i) => (
            <StatsCard
              key={i}
              label={s.label}
              value={s.value}
              change={s.change}
              icon={s.icon}
              color={s.color}
              iconColor={s.iconColor}
              trend={s.change?.includes("+") ? "up" : null}
            />
          ))
        )}
      </div>

      {/* Chart + Quick actions - same layout as admin */}
      <div className="grid gap-6 lg:grid-cols-3">
        <Card className="lg:col-span-2 border-slate-100 bg-white shadow-sm rounded-3xl overflow-hidden flex flex-col">
          <CardContent className="p-8 flex flex-col h-full">
            <div className="flex items-center justify-between mb-8">
              <div>
                <h3 className="text-xl font-bold text-[#101828]">Your donation trends</h3>
                <p className="text-sm text-[#667085] mt-0.5">Giving over the last 12 months</p>
              </div>
              <div className="flex items-center gap-3">
                <div className="h-10 px-4 rounded-xl border border-slate-200 bg-white flex items-center gap-2 text-sm font-bold text-[#344054] cursor-pointer">
                  Last 12 Months
                  <ChevronRight className="w-4 h-4 rotate-90" />
                </div>
                <Button variant="ghost" size="icon" className="h-10 w-10 rounded-xl border border-slate-200" asChild>
                  <Link href="/donations">
                    <ArrowUpRight className="w-4 h-4 text-[#344054]" />
                  </Link>
                </Button>
              </div>
            </div>
            <div className="flex-1 min-h-[300px] w-full">
              {chartLoading ? (
                <div className="h-[300px] flex items-center justify-center gap-2">
                  {[...Array(12)].map((_, i) => (
                    <Skeleton key={i} className="h-full flex-1 rounded-t-md" style={{ minHeight: 40 }} />
                  ))}
                </div>
              ) : chartData?.length > 0 ? (
                <ResponsiveContainer width="100%" height={300}>
                  <LineChart data={chartData} margin={{ top: 16, right: 16, left: 0, bottom: 0 }}>
                    <CartesianGrid strokeDasharray="3 3" stroke="#f1f5f9" vertical={false} />
                    <XAxis dataKey="month" tick={{ fontSize: 11, fill: "#98A2B3", fontWeight: 600 }} axisLine={false} tickLine={false} />
                    <YAxis tick={{ fontSize: 11, fill: "#667085" }} axisLine={false} tickLine={false} tickFormatter={(v) => (v >= 1000 ? `${(v / 1000).toFixed(0)}k` : String(v))} />
                    <Tooltip
                      contentStyle={{ borderRadius: 12, border: "1px solid #e2e8f0" }}
                      formatter={(value) => [value?.toLocaleString?.() ?? value, "Donations"]}
                      labelFormatter={(label) => `Month: ${label}`}
                    />
                    <Line type="monotone" dataKey="total" stroke="#FF553E" strokeWidth={2} dot={{ fill: "#FF553E", r: 3 }} activeDot={{ r: 5 }} connectNulls />
                  </LineChart>
                </ResponsiveContainer>
              ) : (
                <p className="text-sm text-slate-400 py-10 text-center">No donation data for the last 12 months</p>
              )}
            </div>
          </CardContent>
        </Card>

        {/* Quick actions - same style as admin Active Campaigns card */}
        <Card className="border-slate-100 bg-white shadow-sm rounded-3xl overflow-hidden flex flex-col">
          <CardContent className="p-8 flex flex-col h-full">
            <h3 className="text-xl font-bold text-[#101828] mb-6">Quick actions</h3>
            <div className="space-y-4 flex-1">
              <Link
                href="/donations"
                className="flex items-center gap-3 rounded-xl px-4 py-3 text-sm font-semibold text-[#344054] hover:bg-slate-50 transition-colors"
              >
                <span className="inline-flex h-10 w-10 items-center justify-center rounded-xl bg-primary/10 text-primary">
                  <Target className="w-5 h-5" />
                </span>
                Explore campaigns
              </Link>
              <Link
                href="/dashboard/donations"
                className="flex items-center gap-3 rounded-xl px-4 py-3 text-sm font-semibold text-[#344054] hover:bg-slate-50 transition-colors"
              >
                <span className="inline-flex h-10 w-10 items-center justify-center rounded-xl bg-[#EFF8FF] text-[#0086C9]">
                  <Heart className="w-5 h-5" />
                </span>
                My donations
              </Link>
              <Link
                href="/dashboard/settings"
                className="flex items-center gap-3 rounded-xl px-4 py-3 text-sm font-semibold text-[#344054] hover:bg-slate-50 transition-colors"
              >
                <span className="inline-flex h-10 w-10 items-center justify-center rounded-xl bg-[#ECFDF3] text-[#12B76A]">
                  <User className="w-5 h-5" />
                </span>
                Settings
              </Link>
            </div>
            <Button asChild className="mt-8 bg-[#FFF1F1] hover:bg-[#FFE4E4] text-primary font-bold h-12 rounded-xl shadow-none w-full">
              <Link href="/donate">Donate now</Link>
            </Button>
          </CardContent>
        </Card>
      </div>

      {/* Recent donations table - same as admin Recent Activity */}
      <Card className="border-slate-100 bg-white shadow-sm rounded-3xl overflow-hidden">
        <div className="p-8 border-b border-slate-100 flex items-center justify-between">
          <h3 className="text-xl font-bold text-[#101828]">Recent donations</h3>
          <Link href="/dashboard/donations" className="text-sm font-bold text-primary hover:underline">
            View history
          </Link>
        </div>
        <div className="overflow-x-auto">
          <table className="w-full text-left border-collapse">
            <thead>
              <tr className="bg-[#F9FAFB]">
                <th className="px-8 py-4 text-[10px] font-bold text-[#667085] uppercase tracking-wider">Campaign / Note</th>
                <th className="px-8 py-4 text-[10px] font-bold text-[#667085] uppercase tracking-wider">Status</th>
                <th className="px-8 py-4 text-[10px] font-bold text-[#667085] uppercase tracking-wider">Amount</th>
                <th className="px-8 py-4 text-[10px] font-bold text-[#667085] uppercase tracking-wider">Time</th>
                <th className="px-8 py-4 text-[10px] font-bold text-[#667085] uppercase tracking-wider text-right">Action</th>
              </tr>
            </thead>
            <tbody className="divide-y divide-slate-100">
              {recentLoading ? (
                [...Array(5)].map((_, i) => (
                  <tr key={i}>
                    <td className="px-8 py-5">
                      <div className="flex items-center gap-4">
                        <Skeleton className="h-10 w-10 rounded-full shrink-0" />
                        <div className="space-y-2">
                          <Skeleton className="h-4 w-32" />
                          <Skeleton className="h-3 w-24" />
                        </div>
                      </div>
                    </td>
                    <td className="px-8 py-5"><Skeleton className="h-6 w-16 rounded-md" /></td>
                    <td className="px-8 py-5"><Skeleton className="h-4 w-12" /></td>
                    <td className="px-8 py-5"><Skeleton className="h-3 w-20" /></td>
                    <td className="px-8 py-5 text-right"><Skeleton className="h-8 w-16 rounded-lg" /></td>
                  </tr>
                ))
              ) : recentActivity.length === 0 ? (
                <tr>
                  <td colSpan={5} className="px-8 py-12 text-center text-sm text-slate-400">
                    No donations yet. <Link href="/donate" className="text-primary font-medium hover:underline">Make your first donation</Link>
                  </td>
                </tr>
              ) : (
                recentActivity.map((a, i) => (
                  <tr key={a.id || i} className="group hover:bg-slate-50/50 transition-colors">
                    <td className="px-8 py-5">
                      <div className="flex items-center gap-4">
                        <div className={cn("h-10 w-10 rounded-full flex items-center justify-center shrink-0", a.iconBg)}>
                          <a.icon className={cn("w-5 h-5", a.iconColor)} />
                        </div>
                        <div className="min-w-0">
                          <p className="text-sm font-bold text-[#101828] truncate">{a.title}</p>
                          <p className="text-xs text-[#667085] truncate">{a.subtitle}</p>
                        </div>
                      </div>
                    </td>
                    <td className="px-8 py-5">
                      <span className={cn("px-2.5 py-1 rounded-md text-[10px] font-bold tracking-wider", a.statusColor)}>
                        {a.status}
                      </span>
                    </td>
                    <td className="px-8 py-5 text-sm font-bold text-[#101828]">{a.amount}</td>
                    <td className="px-8 py-5 text-xs font-medium text-[#667085] whitespace-nowrap">{a.time}</td>
                    <td className="px-8 py-5 text-right">
                      <Link
                        href="/dashboard/donations"
                        className="text-sm font-medium text-primary hover:underline"
                      >
                        View
                      </Link>
                    </td>
                  </tr>
                ))
              )}
            </tbody>
          </table>
        </div>
      </Card>
    </div>
  );
}
