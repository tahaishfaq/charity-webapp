"use client";

import Link from "next/link";
import { usePathname } from "next/navigation";
import { useSession } from "next-auth/react";
import { LayoutDashboard, Users, BarChart3, Settings, LogOut, Target, DollarSign } from "lucide-react";
import { handleSignOut } from "@/components/auth/SignOutButton";
import { cn } from "@/lib/utils";
import { Sheet, SheetContent } from "@/components/ui/sheet";
import { Avatar, AvatarImage, AvatarFallback } from "@/components/ui/avatar";

const links = [
  { href: "/admin", label: "Dashboard", icon: LayoutDashboard },
  { href: "/admin/campaigns", label: "Campaigns", icon: Target },
  { href: "/admin/users", label: "Volunteers", icon: Users },
  { href: "/admin/donations", label: "Donations", icon: DollarSign },
  { href: "/admin/settings", label: "Settings", icon: Settings },
];

function getInitials(name, email) {
  if (name && typeof name === "string") {
    const parts = name.trim().split(/\s+/);
    if (parts.length >= 2) return (parts[0][0] + parts[parts.length - 1][0]).toUpperCase();
    if (parts[0].length) return parts[0].slice(0, 2).toUpperCase();
  }
  if (email && typeof email === "string") return email.slice(0, 2).toUpperCase();
  return "?";
}

function NavLinks({ pathname, onLinkClick }) {
  return (
    <div className="flex flex-col flex-1 space-y-2 min-h-0">
      {links.map(({ href, label, icon: Icon }) => {
        const isActive = pathname === href;
        return (
          <Link
            key={href}
            href={href}
            onClick={onLinkClick}
            className={cn(
              "flex items-center gap-3 rounded-xl px-4 py-3 text-sm font-semibold transition-all duration-200",
              isActive
                ? "bg-[#FFF1F1] text-primary"
                : "text-[#475467] hover:bg-slate-50 hover:text-secondary",
            )}
          >
            <Icon className={cn("w-5 h-5 shrink-0", isActive ? "text-primary" : "text-[#475467]")} />
            {label}
          </Link>
        );
      })}
    </div>
  );
}

export function AdminSidebar({ sheetOpen, onSheetOpenChange, onLinkClick }) {
  const pathname = usePathname();
  const { data: session } = useSession();
  const initials = getInitials(session?.user?.name, session?.user?.email);

  const sidebarContent = (
    <>
      <div className="shrink-0 p-6 mb-2">
        <Link
          href="/admin"
          onClick={onLinkClick}
          className="flex items-center gap-3"
        >
          <div className="h-10 w-10 relative shrink-0">
            <Image
              src="/images/logo.png"
              alt="Logo"
              fill
              className="object-contain"
            />
          </div>
          <div className="flex flex-col -space-y-0.5">
            <span className="text-[#101828] font-bold text-lg tracking-tight">Khidmateinsaniyat</span>
            <span className="text-[#667085] text-[10px] font-bold uppercase tracking-[0.15em]">Admin Panel</span>
          </div>
        </Link>
      </div>
      <nav className="flex flex-col flex-1 px-4 py-2 min-h-0" aria-label="Admin">
        <NavLinks pathname={pathname} onLinkClick={onLinkClick} />
      </nav>
      <div className="shrink-0 p-4 border-t border-slate-100">
        <div className="flex items-center gap-3 px-2 py-1">
          <Avatar className="h-10 w-10 shrink-0 rounded-full border-2 border-slate-50 shadow-sm">
            {session?.user?.image ? <AvatarImage src={session.user.image} alt="" className="object-cover" /> : null}
            <AvatarFallback className="bg-[#FEF3C7] text-[#92400E] text-xs font-bold">{initials}</AvatarFallback>
          </Avatar>
          <div className="min-w-0 flex-1">
            <p className="text-sm font-bold text-[#101828] truncate">{session?.user?.name || "Admin"}</p>
            <p className="text-[11px] font-medium text-[#667085]">Senior Admin</p>
          </div>
          <button
            type="button"
            onClick={() => { onLinkClick?.(); handleSignOut(); }}
            className="shrink-0 p-2 rounded-lg text-[#667085] hover:bg-slate-50 hover:text-primary transition-colors"
            aria-label="Sign out"
          >
            <LogOut className="w-5 h-5" />
          </button>
        </div>
      </div>
    </>
  );

  return (
    <>
      <Sheet open={sheetOpen} onOpenChange={onSheetOpenChange}>
        <SheetContent side="left" className="w-72 p-0 bg-white border-r">
          <div className="flex flex-col h-full">{sidebarContent}</div>
        </SheetContent>
      </Sheet>

      <aside className="hidden md:flex md:flex-col md:w-68 md:shrink-0 md:h-screen md:bg-white md:border-r md:border-slate-100 md:overflow-hidden">
        <div className="flex flex-col h-full">{sidebarContent}</div>
      </aside>
    </>
  );
}
