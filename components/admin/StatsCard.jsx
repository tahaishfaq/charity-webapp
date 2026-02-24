import { Card, CardContent } from "@/components/ui/card";
import { Skeleton } from "@/components/ui/skeleton";
import { cn } from "@/lib/utils";
import { TrendingUp, TrendingDown, Clock } from "lucide-react";

export function StatsCard({
    label,
    value,
    subValue,
    change,
    icon: Icon,
    color,
    iconColor,
    trend // "up", "down", or null
}) {
    return (
        <Card className="border-slate-100 bg-white shadow-sm rounded-2xl overflow-hidden hover:shadow-md transition-all h-full">
            <CardContent className="py-6 h-full flex flex-col justify-between">
                <div className="flex items-start justify-between space-y-3">
                    <p className="text-xs font-bold text-[#667085] uppercase tracking-wider">{label}</p>
                
                        <Icon className={cn("w-5 h-5", iconColor)} />
                    
                </div>
                <div>
                    <p className="text-2xl font-bold text-[#101828]">{value}</p>
                    {subValue ? (
                        <p className="text-xs font-bold text-primary mt-1.5 flex items-center gap-1">
                            <Clock className="w-3 h-3" />
                            {subValue}
                        </p>
                    ) : change ? (
                        <p className={cn("text-xs font-medium mt-1.5 flex items-center gap-1",
                            trend === "up" || change.includes("+") ? "text-[#12B76A]" :
                                trend === "down" ? "text-destructive" : "text-[#667085]"
                        )}>
                            {(trend === "up" || change.includes("+")) && <TrendingUp className="w-3 h-3" />}
                            {trend === "down" && <TrendingDown className="w-3 h-3" />}
                            {change}
                        </p>
                    ) : null}
                </div>
            </CardContent>
        </Card>
    );
}

export function StatsCardSkeleton() {
    return (
        <Card className="border-slate-100 bg-white shadow-sm rounded-2xl overflow-hidden h-full">
            <CardContent className="p-6 h-full flex flex-col justify-between">
                <div className="flex items-start justify-between space-y-3">
                    <Skeleton className="h-4 w-24" />
                    <Skeleton className="h-10 w-10 rounded-xl" />
                </div>
                <div className="space-y-2">
                    <Skeleton className="h-8 w-20" />
                    <Skeleton className="h-3 w-32" />
                </div>
            </CardContent>
        </Card>
    );
}
