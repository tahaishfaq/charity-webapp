"use client";

import Link from "next/link";
import { usePathname } from "next/navigation";
import { useSession } from "next-auth/react";
import { LayoutDashboard, Users, BarChart3, Settings, LogOut, Target } from "lucide-react";
import { handleSignOut } from "@/components/auth/SignOutButton";
import { cn } from "@/lib/utils";
import { Sheet, SheetContent } from "@/components/ui/sheet";
import { Avatar, AvatarImage, AvatarFallback } from "@/components/ui/avatar";

const links = [
  { href: "/admin", label: "Dashboard", icon: LayoutDashboard },
  { href: "/admin/campaigns", label: "Campaigns", icon: Target },
  { href: "/admin/users", label: "Donors", icon: Users },
  { href: "/admin/donations", label: "Reports", icon: BarChart3 },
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
    <div className="flex flex-col flex-1 space-y-1 min-h-0">
      {links.map(({ href, label, icon: Icon }) => {
        const isActive = pathname === href;
        return (
          <Link
            key={href}
            href={href}
            onClick={onLinkClick}
            className={cn(
              "flex items-center gap-3 rounded-lg px-3 py-2.5 text-sm font-medium transition-colors",
              isActive
                ? "bg-primary text-primary-foreground"
                : "text-slate-300 hover:bg-slate-700/80 hover:text-white",
            )}
          >
            <Icon className="w-5 h-5 shrink-0" />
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
      <div className="shrink-0 p-4">
        <Link
          href="/admin"
          onClick={onLinkClick}
          className="flex flex-col gap-0.5"
        >
          <div className="bg-primary rounded px-3 py-2 w-fit">
            <span className="text-primary-foreground font-bold text-sm tracking-tight">AdminPanel</span>
          </div>
          <span className="text-slate-400 text-xs font-medium uppercase tracking-wider">Control Center</span>
        </Link>
      </div>
      <nav className="flex flex-col flex-1 p-4 min-h-0" aria-label="Admin">
        <NavLinks pathname={pathname} onLinkClick={onLinkClick} />
      </nav>
      <div className="shrink-0 p-4 border-t border-slate-700">
        <div className="flex items-center gap-3">
          <Avatar className="h-10 w-10 shrink-0 rounded-full border-2 border-slate-600">
            {session?.user?.image ? <AvatarImage src={session.user.image} alt="" className="object-cover" /> : null}
            <AvatarFallback className="bg-amber-600/80 text-white text-sm font-bold">{initials}</AvatarFallback>
          </Avatar>
          <div className="min-w-0 flex-1">
            <p className="text-sm font-medium text-white truncate">{session?.user?.name || "Admin"}</p>
            <p className="text-xs text-slate-400">Senior Admin</p>
          </div>
          <button
            type="button"
            onClick={() => { onLinkClick?.(); handleSignOut(); }}
            className="shrink-0 p-2 rounded-lg text-slate-400 hover:bg-slate-700 hover:text-white transition-colors"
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
        <SheetContent side="left" className="w-68 p-0 bg-slate-900 border-slate-800">
          <div className="flex flex-col h-full">{sidebarContent}</div>
        </SheetContent>
      </Sheet>

      <aside className="hidden md:flex md:flex-col md:w-64 md:shrink-0 md:h-screen md:bg-slate-900 md:overflow-hidden">
        <div className="flex flex-col h-full">{sidebarContent}</div>
      </aside>
    </>
  );
}
