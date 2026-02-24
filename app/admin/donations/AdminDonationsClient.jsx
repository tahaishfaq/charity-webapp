"use client";

import { useState, useMemo, useEffect } from "react";
import Link from "next/link";
import Image from "next/image";
import { Card, CardContent } from "@/components/ui/card";
import { Button } from "@/components/ui/button";
import { Input } from "@/components/ui/input";
import {
    Search, Download, Calendar, DollarSign, Megaphone,
    TrendingUp, CheckCircle2, MoreHorizontal, User,
    ArrowUpRight, Filter, ChevronLeft, ChevronRight,
    TrendingDown, Star, Wallet, Activity, Eye, FileText,
    Clock, X
} from "lucide-react";
import {
    Dialog,
    DialogContent,
    DialogDescription,
    DialogHeader,
    DialogTitle,
} from "@/components/ui/dialog";
import { Badge } from "@/components/ui/badge";
import { cn } from "@/lib/utils";
import { Avatar, AvatarFallback, AvatarImage } from "@/components/ui/avatar";
import { DonationStatusActions } from "./DonationStatusActions";
import { Skeleton } from "@/components/ui/skeleton";
import { StatsCard, StatsCardSkeleton } from "@/components/admin/StatsCard";


export function AdminDonationsClient({ initialDonations }) {
    const [donations, setDonations] = useState(initialDonations || []);
    const [search, setSearch] = useState("");
    const [campaignFilter, setCampaignFilter] = useState("all");
    const [dateRange, setDateRange] = useState("last-30");
    const [minAmount, setMinAmount] = useState("");
    const [maxAmount, setMaxAmount] = useState("");
    const [selectedDonation, setSelectedDonation] = useState(null);
    const [analytics, setAnalytics] = useState(null);
    const [loading, setLoading] = useState(!initialDonations);

    useEffect(() => {
        async function loadData() {
            try {
                const [statsRes, donationsRes] = await Promise.all([
                    fetch("/api/admin/donations/stats"),
                    fetch("/api/admin/donations")
                ]);

                if (statsRes.ok) setAnalytics(await statsRes.json());
                if (donationsRes.ok) {
                    const data = await donationsRes.json();
                    setDonations(data.donations);
                }
            } catch (e) {
                console.error("Failed to load donations data:", e);
            } finally {
                setLoading(false);
            }
        }
        loadData();
    }, []);

    const filtered = useMemo(() => {
        if (!donations) return [];
        return donations.filter((d) => {
            const name = (d.userId?.name || d.donorName || "").toLowerCase();
            const email = (d.userId?.email || d.donorEmail || "").toLowerCase();
            const searchMatch = !search ||
                name.includes(search.toLowerCase()) ||
                email.includes(search.toLowerCase()) ||
                String(d._id).includes(search.toLowerCase()) ||
                (d.campaignName || "").toLowerCase().includes(search.toLowerCase());

            const campaignMatch = campaignFilter === "all" || d.campaignName === campaignFilter;

            const amount = Number(d.amount);
            const minMatch = !minAmount || amount >= Number(minAmount);
            const maxMatch = !maxAmount || amount <= Number(maxAmount);

            let dateMatch = true;
            if (dateRange !== "all") {
                const now = new Date();
                const dDate = new Date(d.createdAt);
                if (dateRange === "last-7") {
                    const sevenDaysAgo = new Date();
                    sevenDaysAgo.setDate(now.getDate() - 7);
                    dateMatch = dDate >= sevenDaysAgo;
                } else if (dateRange === "last-30") {
                    const thirtyDaysAgo = new Date();
                    thirtyDaysAgo.setDate(now.getDate() - 30);
                    dateMatch = dDate >= thirtyDaysAgo;
                } else if (dateRange === "this-month") {
                    dateMatch = dDate.getMonth() === now.getMonth() && dDate.getFullYear() === now.getFullYear();
                }
            }

            return searchMatch && campaignMatch && minMatch && maxMatch && dateMatch;
        });
    }, [donations, search, campaignFilter, minAmount, maxAmount, dateRange]);

    const activeFilters = useMemo(() => {
        const filters = [];
        if (search) filters.push({ key: "search", label: `Search: ${search}` });
        if (campaignFilter !== "all") filters.push({ key: "campaign", label: `Campaign: ${campaignFilter.slice(0, 15)}...` });
        if (dateRange !== "all") filters.push({ key: "date", label: `Range: ${dateRange.replace("-", " ")}` });
        if (minAmount) filters.push({ key: "min", label: `Min: $${minAmount}` });
        if (maxAmount) filters.push({ key: "max", label: `Max: $${maxAmount}` });
        return filters;
    }, [search, campaignFilter, dateRange, minAmount, maxAmount]);

    const stats = [
        { label: "Total Donations", value: `$${Number(analytics?.totalRaised || 0).toLocaleString()}`, change: `${analytics?.percentChangeFromLastMonth > 0 ? "+" : ""}${analytics?.percentChangeFromLastMonth || 0}% this month`, icon: Wallet, color: "bg-[#EFF8FF]", iconColor: "text-[#0086C9]" },
        { label: "Active Campaigns", value: String(analytics?.activeCampaigns || 0), change: `${analytics?.endingThisWeek || 0} Ending soon`, icon: Megaphone, color: "bg-[#FFF9F2]", iconColor: "text-[#F79009]" },
        { label: "Top Monthly Donor", value: analytics?.topDonor ? analytics.topDonor.name : "No Data", subValue: analytics?.topDonor ? `$${Number(analytics.topDonor.total).toLocaleString()} total` : "$0.00 total", icon: Star, color: "bg-[#FFF1F1]", iconColor: "text-primary" },
        { label: "Success Rate", value: `${analytics?.successRate || 100}%`, change: "Across all gateways", icon: CheckCircle2, color: "bg-[#ECFDF3]", iconColor: "text-[#12B76A]" },
    ];

    const campaigns = Array.from(new Set(donations.map(d => d.campaignName).filter(Boolean)));

    const handleExport = () => {
        const headers = ["ID", "Donor", "Email", "Amount", "Currency", "Campaign", "Status", "Date"];
        const rows = filtered.map(d => [
            d._id,
            d.userId?.name || d.donorName || "Anonymous",
            d.userId?.email || d.donorEmail,
            d.amount,
            d.currency,
            d.campaignName || "General Fund",
            d.status,
            new Date(d.createdAt).toLocaleString()
        ]);
        const csv = [headers, ...rows].map(r => r.join(",")).join("\n");
        const blob = new Blob([csv], { type: "text/csv" });
        const url = URL.createObjectURL(blob);
        const a = document.createElement("a");
        a.href = url;
        a.download = `donations_export_${new Date().toISOString().slice(0, 10)}.csv`;
        a.click();
    };

    const popularCampaigns = analytics?.popularCampaigns || Array.from(new Set(donations.map(d => d.campaignName).filter(Boolean))).slice(0, 3).map(cid => {
        return {
            id: cid,
            name: cid.length > 20 ? "Campaign Item" : cid,
            progress: 0,
            color: "bg-primary"
        };
    });

    return (
        <div className="space-y-8 pb-10">
            {/* Header with Search & Buttons */}
            <div className="flex flex-col md:flex-row md:items-center justify-between gap-4">
                <h1 className="text-2xl font-bold text-[#101828]">Donation Management</h1>
                <div className="flex items-center gap-3">
                    <div className="relative flex-1 md:w-80">
                        <Search className="absolute left-3 top-1/2 -underline-y-1/2 -translate-y-1/2 w-4 h-4 text-[#667085]" />
                        <Input
                            placeholder="Search donor, ID, campaign..."
                            className="pl-10 h-11 bg-[#F9FAFB] border-slate-200 rounded-xl"
                            value={search}
                            onChange={(e) => setSearch(e.target.value)}
                        />
                    </div>
                    <Button
                        onClick={handleExport}
                        className="h-11 bg-primary hover:bg-primary/90 text-white font-bold rounded-xl px-4 flex items-center gap-2"
                    >
                        <Download className="w-4 h-4" />
                        Export CSV
                    </Button>
                </div>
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

            {/* Active Filters Bar */}
            {activeFilters.length > 0 && (
                <div className="flex flex-wrap items-center gap-2">
                    <span className="text-xs font-bold text-[#667085] mr-2">Applied Filters:</span>
                    {activeFilters.map(f => (
                        <Badge key={f.key} variant="secondary" className="bg-[#F2F4F7] text-[#344054] hover:bg-slate-200 border-none px-3 py-1.5 rounded-full flex items-center gap-2 capitalize">
                            {f.label}
                            <X
                                className="w-3.5 h-3.5 cursor-pointer hover:text-primary"
                                onClick={() => {
                                    if (f.key === "search") setSearch("");
                                    else if (f.key === "campaign") setCampaignFilter("all");
                                    else if (f.key === "date") setDateRange("all");
                                    else if (f.key === "min") setMinAmount("");
                                    else if (f.key === "max") setMaxAmount("");
                                }}
                            />
                        </Badge>
                    ))}
                    <button
                        onClick={() => {
                            setSearch("");
                            setCampaignFilter("all");
                            setDateRange("all");
                            setMinAmount("");
                            setMaxAmount("");
                        }}
                        className="text-xs font-bold text-primary hover:underline ml-2"
                    >
                        Clear All
                    </button>
                </div>
            )}

            {/* Filters Card */}
            <Card className="border-slate-100 bg-white shadow-sm rounded-2xl overflow-hidden lg:p-1.5">
                <CardContent className="p-6 lg:p-4 grid gap-4 md:grid-cols-4 items-end">
                    <div className="space-y-2">
                        <label className="text-[10px] font-bold text-[#667085] uppercase tracking-wider px-1">Date Range</label>
                        <select
                            className="h-11 w-full px-3 bg-[#F9FAFB] border border-slate-200 rounded-xl text-sm font-bold text-[#344054] cursor-pointer outline-none"
                            value={dateRange}
                            onChange={(e) => setDateRange(e.target.value)}
                        >
                            <option value="all">All Time</option>
                            <option value="last-7">Last 7 Days</option>
                            <option value="last-30">Last 30 Days</option>
                            <option value="this-month">This Month</option>
                        </select>
                    </div>
                    <div className="space-y-2">
                        <label className="text-[10px] font-bold text-[#667085] uppercase tracking-wider px-1">Campaign</label>
                        <select
                            className="h-11 w-full px-3 bg-[#F9FAFB] border border-slate-200 rounded-xl text-sm font-bold text-[#344054] cursor-pointer outline-none"
                            value={campaignFilter}
                            onChange={(e) => setCampaignFilter(e.target.value)}
                        >
                            <option value="all">All Campaigns</option>
                            {campaigns.map(c => <option key={c} value={c}>{c}</option>)}
                        </select>
                    </div>
                    <div className="space-y-2">
                        <label className="text-[10px] font-bold text-[#667085] uppercase tracking-wider px-1">Amount</label>
                        <div className="flex items-center gap-2">
                            <Input placeholder="Min" className="h-11 bg-[#F9FAFB] border-slate-200 rounded-xl" value={minAmount} onChange={(e) => setMinAmount(e.target.value)} />
                            <span className="text-slate-300">-</span>
                            <Input placeholder="Max" className="h-11 bg-[#F9FAFB] border-slate-200 rounded-xl" value={maxAmount} onChange={(e) => setMaxAmount(e.target.value)} />
                        </div>
                    </div>
                    <Button
                        variant="ghost"
                        onClick={() => {
                            setSearch("");
                            setCampaignFilter("all");
                            setDateRange("all");
                            setMinAmount("");
                            setMaxAmount("");
                        }}
                        className="h-11 bg-[#F2F4F7] text-[#344054] font-bold rounded-xl hover:bg-[#E4E7EB]"
                    >
                        Reset
                    </Button>
                </CardContent>
            </Card>

            {/* Transaction Table */}
            <Card className="border-slate-100 bg-white shadow-sm rounded-3xl overflow-hidden">
                <div className="overflow-x-auto">
                    <table className="w-full text-left border-collapse">
                        <thead>
                            <tr className="bg-[#F9FAFB]">
                                <th className="px-8 py-5 text-[10px] font-bold text-[#667085] uppercase tracking-wider">Transaction ID</th>
                                <th className="px-8 py-5 text-[10px] font-bold text-[#667085] uppercase tracking-wider">Donor</th>
                                <th className="px-8 py-5 text-[10px] font-bold text-[#667085] uppercase tracking-wider">Amount</th>
                                <th className="px-8 py-5 text-[10px] font-bold text-[#667085] uppercase tracking-wider">Campaign</th>
                                <th className="px-8 py-5 text-[10px] font-bold text-[#667085] uppercase tracking-wider whitespace-nowrap">Date & Time</th>
                                <th className="px-8 py-5 text-[10px] font-bold text-[#667085] uppercase tracking-wider">Status</th>
                                <th className="px-8 py-5 text-[10px] font-bold text-[#667085] uppercase tracking-wider text-right">Actions</th>
                            </tr>
                        </thead>
                        <tbody className="divide-y divide-slate-100">
                            {loading ? (
                                [...Array(5)].map((_, i) => (
                                    <tr key={i}>
                                        <td className="px-8 py-6"><Skeleton className="h-4 w-20" /></td>
                                        <td className="px-8 py-6">
                                            <div className="flex items-center gap-3">
                                                <Skeleton className="h-10 w-10 rounded-full" />
                                                <div className="space-y-1.5">
                                                    <Skeleton className="h-4 w-24" />
                                                    <Skeleton className="h-3 w-32" />
                                                </div>
                                            </div>
                                        </td>
                                        <td className="px-8 py-6"><Skeleton className="h-4 w-16" /></td>
                                        <td className="px-8 py-6"><Skeleton className="h-6 w-24 rounded-full" /></td>
                                        <td className="px-8 py-6">
                                            <Skeleton className="h-3 w-20" />
                                            <Skeleton className="h-2 w-16 mt-1" />
                                        </td>
                                        <td className="px-8 py-6"><Skeleton className="h-4 w-20" /></td>
                                        <td className="px-8 py-6 text-right"><Skeleton className="h-8 w-8 ml-auto rounded-lg" /></td>
                                    </tr>
                                ))
                            ) : filtered.length === 0 ? (
                                <tr>
                                    <td colSpan={7} className="px-8 py-20 text-center text-muted-foreground font-medium">
                                        No donations found matching your criteria.
                                    </td>
                                </tr>
                            ) : (
                                filtered.slice(0, 10).map((d) => (
                                    <tr key={d._id} className="group hover:bg-slate-50/50 transition-all">
                                        <td className="px-8 py-6 text-xs font-bold text-[#667085]">#TXN-{String(d._id).slice(-5)}</td>
                                        <td className="px-8 py-6">
                                            <div className="flex items-center gap-4">
                                                <Avatar className="h-10 w-10 border-2 border-slate-50">
                                                    {d.userId?.image && <AvatarImage src={d.userId.image} />}
                                                    <AvatarFallback className="bg-[#F2F4F7] text-[#475467] font-bold text-xs">
                                                        {(d.userId?.name || d.donorName || "?")[0]}
                                                    </AvatarFallback>
                                                </Avatar>
                                                <div className="min-w-0">
                                                    <p className="text-sm font-bold text-[#101828] truncate">{d.userId?.name || d.donorName || "Anonymous"}</p>
                                                    <p className="text-xs text-[#667085] truncate">{d.userId?.email || d.donorEmail}</p>
                                                </div>
                                            </div>
                                        </td>
                                        <td className="px-8 py-6 text-sm font-bold text-[#101828]">
                                            {d.currency === "USD" ? `$${d.amount}` : `PKR ${Number(d.amount).toLocaleString()}`}
                                        </td>
                                        <td className="px-8 py-6">
                                            {d.campaignName ? (
                                                <span className="px-3 py-1.5 rounded-full text-[10px] font-bold uppercase tracking-wider bg-[#EFF8FF] text-[#0086C9]">
                                                    {d.campaignName}
                                                </span>
                                            ) : (
                                                <span className="text-xs text-slate-300">General Fund</span>
                                            )}
                                        </td>
                                        <td className="px-8 py-6">
                                            <div className="text-xs font-bold text-[#101828]">{new Date(d.createdAt).toLocaleDateString("en-US", { month: "short", day: "numeric", year: "numeric" })}</div>
                                            <div className="text-[10px] text-[#667085] mt-0.5">{new Date(d.createdAt).toLocaleTimeString("en-US", { hour: "2-digit", minute: "2-digit", hour12: true })}</div>
                                        </td>
                                        <td className="px-8 py-6">
                                            <div className="flex items-center gap-1.5">
                                                <div className={cn("h-1.5 w-1.5 rounded-full",
                                                    d.status === "completed" ? "bg-[#12B76A]" :
                                                        d.status === "pending" ? "bg-[#F79009]" : "bg-destructive"
                                                )} />
                                                <span className={cn("text-xs font-bold capitalize",
                                                    d.status === "completed" ? "text-[#12B76A]" :
                                                        d.status === "pending" ? "text-[#F79009]" : "text-destructive"
                                                )}>
                                                    {d.status === "completed" ? "Success" : d.status}
                                                </span>
                                            </div>
                                        </td>
                                        <td className="px-8 py-6 text-right">
                                            <div className="flex items-center justify-end gap-2">
                                                {d.screenshot && (
                                                    <Button
                                                        variant="ghost"
                                                        size="icon"
                                                        className="h-8 w-8 text-[#0086C9] hover:text-[#0086C9] hover:bg-[#EFF8FF] rounded-lg"
                                                        asChild
                                                    >
                                                        <a href={d.screenshot} target="_blank" rel="noopener noreferrer">
                                                            <FileText className="w-4 h-4" />
                                                        </a>
                                                    </Button>
                                                )}
                                                <Button
                                                    variant="ghost"
                                                    size="icon"
                                                    onClick={() => setSelectedDonation(d)}
                                                    className="h-8 w-8 text-primary hover:text-primary hover:bg-[#FFF1F1] rounded-lg"
                                                >
                                                    <Eye className="w-4 h-4" />
                                                </Button>
                                                <DonationStatusActions donationId={d._id} currentStatus={d.status} />
                                            </div>
                                        </td>
                                    </tr>
                                ))
                            )}
                        </tbody>
                    </table>
                </div>

                {/* Pagination Sidebar */}
                <div className="p-8 border-t border-slate-100 flex items-center justify-between">
                    <p className="text-sm text-[#667085] font-medium">Showing 1 to {Math.min(filtered.length, 10)} of {filtered.length} donations</p>
                    <div className="flex items-center gap-1">
                        <Button variant="ghost" size="icon" className="h-8 w-8 rounded-lg border border-slate-200" disabled>
                            <ChevronLeft className="w-4 h-4" />
                        </Button>
                        <Button variant="ghost" size="icon" className="h-8 w-8 rounded-lg bg-primary text-white font-bold hover:bg-primary/90">1</Button>
                        <Button variant="ghost" size="icon" className="h-8 w-8 rounded-lg border border-slate-200" disabled>
                            <ChevronRight className="w-4 h-4" />
                        </Button>
                    </div>
                </div>
            </Card>

            {/* Charts & Popular Campaigns Row */}
            <div className="grid gap-6 lg:grid-cols-3">
                {/* Weekly Donation Bar Chart Mockup */}
                <Card className="lg:col-span-2 border-slate-100 bg-white shadow-sm rounded-3xl overflow-hidden flex flex-col pt-8">
                    <div className="px-8 pb-4 flex items-center justify-between">
                        <h3 className="text-xl font-bold text-[#101828]">Donation Volume (Weekly)</h3>
                        <span className="px-2.5 py-1 rounded-md bg-[#FFF1F1] text-primary text-[10px] font-bold uppercase tracking-wider">Update Live</span>
                    </div>
                    <CardContent className="px-8 py-8 flex items-end justify-between h-64 gap-2 relative">
                        {analytics?.weeklyVolume ? (
                            analytics.weeklyVolume.map((day, i) => (
                                <div key={i} className="flex-1 flex flex-col items-center gap-4 group">
                                    <div className="relative w-full flex flex-col items-center justify-end h-32">
                                        <div className="absolute bottom-full mb-2 opacity-0 group-hover:opacity-100 transition-opacity bg-[#101828] text-white text-[10px] font-bold px-2 py-1 rounded-md z-10">
                                            ${Number(day.total).toLocaleString()}
                                        </div>
                                        <div
                                            className={cn("w-full rounded-md transition-all hover:opacity-80", i === 6 ? "bg-primary" : "bg-slate-100")}
                                            style={{ height: `${Math.max(10, Math.min(100, (day.total / (Math.max(...analytics.weeklyVolume.map(d => d.total)) || 1)) * 100))}%` }}
                                        />
                                    </div>
                                    <span className="text-[10px] font-bold text-[#98A2B3] uppercase tracking-wider">
                                        {day.day}
                                    </span>
                                </div>
                            ))
                        ) : (
                            [...Array(7)].map((_, i) => (
                                <div key={i} className="flex-1 flex flex-col items-center gap-4">
                                    <div className="w-full bg-slate-50 rounded-md h-20" />
                                    <div className="h-3 w-8 bg-slate-50 rounded" />
                                </div>
                            ))
                        )}
                    </CardContent>
                </Card>

                {/* Popular Campaigns Sidebar */}
                <Card className="border-slate-100 bg-white shadow-sm rounded-3xl overflow-hidden flex flex-col p-8">
                    <h3 className="text-xl font-bold text-[#101828] mb-8">Popular Campaigns</h3>
                    <div className="space-y-8 flex-1">
                        {loading ? (
                            [...Array(3)].map((_, i) => (
                                <div key={i} className="flex items-center gap-4">
                                    <Skeleton className="h-10 w-10 rounded-lg shrink-0" />
                                    <div className="flex-1 space-y-2">
                                        <div className="flex justify-between">
                                            <Skeleton className="h-4 w-24" />
                                            <Skeleton className="h-3 w-8" />
                                        </div>
                                        <Skeleton className="h-1.5 w-full rounded-full" />
                                    </div>
                                </div>
                            ))
                        ) : popularCampaigns.length > 0 ? popularCampaigns.map((c) => (
                            <div key={c.id} className="flex items-center gap-4">
                                <div className={cn("h-10 w-10 flex items-center justify-center rounded-lg text-[10px] font-bold bg-[#FFF1F1] text-primary shrink-0")}>
                                    {c.name.slice(0, 2).toUpperCase()}
                                </div>
                                <div className="flex-1 min-w-0 space-y-1.5">
                                    <div className="flex justify-between items-center text-xs">
                                        <span className="font-bold text-[#344054] truncate">{c.name}</span>
                                        <span className="font-bold text-[#667085]">{c.progress}%</span>
                                    </div>
                                    <div className="h-1.5 w-full rounded-full bg-slate-50 overflow-hidden relative">
                                        <div className={cn("h-full rounded-full transition-all bg-primary")} style={{ width: `${c.progress}%` }} />
                                    </div>
                                </div>
                            </div>
                        )) : (
                            <p className="text-sm text-[#667085] text-center py-10">No active campaigns.</p>
                        )}
                    </div>
                </Card>
            </div>

            <Dialog open={!!selectedDonation} onOpenChange={(open) => !open && setSelectedDonation(null)}>
                <DialogContent className="sm:max-w-[500px] rounded-3xl p-0 overflow-hidden border-none">
                    <div className="bg-primary p-8 text-white">
                        <DialogHeader>
                            <DialogTitle className="text-2xl font-bold">Donation Details</DialogTitle>
                            <DialogDescription className="text-white/80">
                                Transaction ID: #TXN-{String(selectedDonation?._id).slice(-8)}
                            </DialogDescription>
                        </DialogHeader>
                    </div>
                    <div className="p-8 space-y-6">
                        <div className="grid grid-cols-2 gap-6">
                            <div>
                                <p className="text-[10px] font-bold text-[#667085] uppercase tracking-wider">Donor</p>
                                <p className="text-sm font-bold text-[#101828] mt-1">{selectedDonation?.userId?.name || selectedDonation?.donorName || "Anonymous"}</p>
                            </div>
                            <div>
                                <p className="text-[10px] font-bold text-[#667085] uppercase tracking-wider">Amount</p>
                                <p className="text-sm font-bold text-[#101828] mt-1">
                                    {selectedDonation?.currency === "USD" ? `$${selectedDonation?.amount}` : `PKR ${Number(selectedDonation?.amount).toLocaleString()}`}
                                </p>
                            </div>
                            <div>
                                <p className="text-[10px] font-bold text-[#667085] uppercase tracking-wider">Payment Method</p>
                                <p className="text-sm font-bold text-[#101828] mt-1 capitalize">{selectedDonation?.paymentMethod?.replace("_", " ")}</p>
                            </div>
                            <div>
                                <p className="text-[10px] font-bold text-[#667085] uppercase tracking-wider">Status</p>
                                <Badge className={cn("mt-1 font-bold", selectedDonation?.status === "completed" ? "bg-[#ECFDF3] text-[#12B76A]" : "bg-slate-100 text-slate-600")}>
                                    {selectedDonation?.status?.toUpperCase()}
                                </Badge>
                            </div>
                        </div>

                        <div className="border-t border-slate-100 pt-6">
                            <p className="text-[10px] font-bold text-[#667085] uppercase tracking-wider">Campaign</p>
                            <p className="text-sm font-bold text-[#101828] mt-1">{selectedDonation?.campaignName || "General Fund"}</p>
                        </div>

                        {selectedDonation?.note && (
                            <div className="border-t border-slate-100 pt-6">
                                <p className="text-[10px] font-bold text-[#667085] uppercase tracking-wider">Donor Note</p>
                                <p className="text-sm text-[#344054] mt-1 italic">{selectedDonation.note}</p>
                            </div>
                        )}

                        {selectedDonation?.screenshot && (
                            <div className="border-t border-slate-100 pt-6">
                                <p className="text-[10px] font-bold text-[#667085] uppercase tracking-wider mb-2">Attached Receipt</p>
                                <a
                                    href={selectedDonation.screenshot}
                                    target="_blank"
                                    rel="noopener noreferrer"
                                    className="block group relative aspect-video w-full rounded-2xl overflow-hidden border border-slate-200"
                                >
                                    <Image
                                        src={selectedDonation.screenshot}
                                        alt="Payment Receipt"
                                        fill
                                        className="object-cover group-hover:scale-105 transition-transform"
                                    />
                                    <div className="absolute inset-0 bg-black/40 opacity-0 group-hover:opacity-100 transition-opacity flex items-center justify-center text-white font-bold gap-2">
                                        <Eye className="w-5 h-5" />
                                        View Full Receipt
                                    </div>
                                </a>
                            </div>
                        )}
                    </div>
                </DialogContent>
            </Dialog>
        </div>
    );
}
