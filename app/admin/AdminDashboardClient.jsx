"use client";

import { useState, useEffect } from "react";
import Link from "next/link";
import { Card, CardContent } from "@/components/ui/card";
import { Button } from "@/components/ui/button";
import {
    DollarSign, Users, Megaphone, MoreVertical, ArrowUpRight, Gift, ChevronRight,
    CheckCircle2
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

export function AdminDashboardClient({ user }) {
    const [data, setData] = useState(null);
    const [chartData, setChartData] = useState(null);
    const [recentList, setRecentList] = useState(null);
    const [activeCampaigns, setActiveCampaigns] = useState(null);
    const [loading, setLoading] = useState(true);
    const [chartLoading, setChartLoading] = useState(true);
    const [recentLoading, setRecentLoading] = useState(true);
    const [campaignsLoading, setCampaignsLoading] = useState(true);

    useEffect(() => {
        async function fetchAnalytics() {
            try {
                const res = await fetch("/api/admin/analytics");
                if (res.ok) setData(await res.json());
            } catch (err) {
                console.error(err);
            } finally {
                setLoading(false);
            }
        }
        fetchAnalytics();
    }, []);

    useEffect(() => {
        async function fetchDonationStats() {
            try {
                const res = await fetch("/api/admin/donations/stats");
                if (res.ok) {
                    const json = await res.json();
                    setChartData(json.monthlyVolume || []);
                }
            } catch (err) {
                console.error(err);
            } finally {
                setChartLoading(false);
            }
        }
        fetchDonationStats();
    }, []);

    useEffect(() => {
        async function fetchRecent() {
            try {
                const res = await fetch("/api/admin/donations/recent");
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

    useEffect(() => {
        async function fetchActiveCampaigns() {
            try {
                const res = await fetch("/api/admin/campaigns?tab=active");
                if (res.ok) {
                    const list = await res.json();
                    setActiveCampaigns(Array.isArray(list) ? list : []);
                }
            } catch (err) {
                console.error(err);
            } finally {
                setCampaignsLoading(false);
            }
        }
        fetchActiveCampaigns();
    }, []);

    const stats = [
        { label: "Total Funds Raised", value: `$${Number(data?.totalRaised || 0).toLocaleString()}`, change: `${data?.percentChangeFromLastMonth > 0 ? "+" : ""}${data?.percentChangeFromLastMonth || 0}% vs last month`, icon: DollarSign, color: "bg-[#FFF1F1]", iconColor: "text-primary" },
        { label: "Active Volunteers", value: String(data?.activeDonors || 0), change: `+${data?.newDonorsToday || 0} today`, icon: Users, color: "bg-[#EFF8FF]", iconColor: "text-[#0086C9]" },
        { label: "Ongoing Campaigns", value: String(data?.activeCampaigns || 0), change: `${data?.endingThisWeek || 0} ending soon`, icon: Megaphone, color: "bg-[#FFF9F2]", iconColor: "text-[#F79009]" },
        { label: "Success Rate", value: `${data?.successRate ?? 100}%`, change: "Across all gateways", icon: CheckCircle2, color: "bg-[#ECFDF3]", iconColor: "text-[#12B76A]" },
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
            {/* Page title */}
            <div className="flex flex-col gap-1">
                <h1 className="text-3xl font-bold text-[#101828]">
                    Dashboard
                </h1>
                <p className="text-sm text-[#667085] mt-0.5">
                    Good morning, {user?.name?.split(" ")[0] || "Admin"}
                </p>
            </div>

            {/* Stats Grid */}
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
                            trend={s.change.includes("+") ? "up" : null}
                        />
                    ))
                )}
            </div>

            {/* Main Charts & Side Section */}
            <div className="grid gap-6 lg:grid-cols-3">
                {/* Donation Trends Chart Mockup */}
                <Card className="lg:col-span-2 border-slate-100 bg-white shadow-sm rounded-3xl overflow-hidden flex flex-col">
                    <CardContent className="p-8 flex flex-col h-full">
                        <div className="flex items-center justify-between mb-8">
                            <div>
                                <h3 className="text-xl font-bold text-[#101828]">Donation Trends</h3>
                                <p className="text-sm text-[#667085] mt-0.5">Revenue performance over the last 12 months</p>
                            </div>
                            <div className="flex items-center gap-3">
                                <div className="h-10 px-4 rounded-xl border border-slate-200 bg-white flex items-center gap-2 text-sm font-bold text-[#344054] cursor-pointer">
                                    Last 12 Months
                                    <ChevronRight className="w-4 h-4 rotate-90" />
                                </div>
                                <Button variant="ghost" size="icon" className="h-10 w-10 rounded-xl border border-slate-200">
                                    <ArrowUpRight className="w-4 h-4 text-[#344054]" />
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

                {/* Active Campaigns Side List */}
                <Card className="border-slate-100 bg-white shadow-sm rounded-3xl overflow-hidden flex flex-col">
                    <CardContent className="p-8 flex flex-col h-full">
                        <h3 className="text-xl font-bold text-[#101828] mb-6">Active Campaigns</h3>
                        <div className="space-y-6 flex-1">
                            {campaignsLoading ? (
                                [...Array(3)].map((_, i) => (
                                    <div key={i} className="space-y-2">
                                        <div className="flex justify-between">
                                            <Skeleton className="h-4 w-24" />
                                            <Skeleton className="h-4 w-8" />
                                        </div>
                                        <Skeleton className="h-2 w-full rounded-full" />
                                    </div>
                                ))
                            ) : activeCampaigns?.length > 0 ? (
                                activeCampaigns.slice(0, 5).map((c) => (
                                    <Link key={c._id} href={`/admin/campaigns/${c._id}/edit`} className="block space-y-2 group">
                                        <div className="flex justify-between items-center text-sm">
                                            <span className="font-bold text-[#344054] group-hover:text-primary truncate pr-2">{c.title}</span>
                                            <span className="font-bold text-[#667085] shrink-0">{c.percent}%</span>
                                        </div>
                                        <div className="h-2 w-full rounded-full bg-slate-100 overflow-hidden">
                                            <div className={cn("h-full rounded-full bg-primary transition-all")} style={{ width: `${Math.min(100, c.percent)}%` }} />
                                        </div>
                                    </Link>
                                ))
                            ) : (
                                <p className="text-sm text-center text-slate-400 py-10">No active campaigns</p>
                            )}
                        </div>
                        <Button asChild className="mt-8 bg-[#FFF1F1] hover:bg-[#FFE4E4] text-primary font-bold h-12 rounded-xl shadow-none w-full">
                            <Link href="/admin/campaigns">View All Campaigns</Link>
                        </Button>
                    </CardContent>
                </Card>
            </div>

            {/* Recent Activity Table */}
            <Card className="border-slate-100 bg-white shadow-sm rounded-3xl overflow-hidden">
                <div className="p-8 border-b border-slate-100 flex items-center justify-between">
                    <h3 className="text-xl font-bold text-[#101828]">Recent Activity</h3>
                    <Link href="/admin/donations" className="text-sm font-bold text-primary hover:underline">View History</Link>
                </div>
                <div className="overflow-x-auto">
                    <table className="w-full text-left border-collapse">
                        <thead>
                            <tr className="bg-[#F9FAFB]">
                                <th className="px-8 py-4 text-[10px] font-bold text-[#667085] uppercase tracking-wider">Action / Event</th>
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
                                        <td className="px-8 py-5 text-right"><Skeleton className="h-8 w-8 ml-auto rounded-lg" /></td>
                                    </tr>
                                ))
                            ) : recentActivity.length === 0 ? (
                                <tr>
                                    <td colSpan={5} className="px-8 py-12 text-center text-sm text-slate-400">
                                        No recent donations
                                    </td>
                                </tr>
                            ) : recentActivity.map((a, i) => (
                                <tr key={i} className="group hover:bg-slate-50/50 transition-colors">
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
                                        <button className="p-2 rounded-lg text-[#98A2B3] hover:bg-white hover:text-[#101828] hover:shadow-sm transition-all">
                                            <MoreVertical className="w-5 h-5" />
                                        </button>
                                    </td>
                                </tr>
                            ))}
                        </tbody>
                    </table>
                </div>
            </Card>
        </div>
    );
}
