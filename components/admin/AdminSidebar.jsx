"use client";

import Link from "next/link";
import Image from "next/image";
import { usePathname } from "next/navigation";
import { useSession } from "next-auth/react";
import {
  LayoutDashboard,
  Users,
  Settings,
  LogOut,
  Target,
  DollarSign,
} from "lucide-react";
import { handleSignOut } from "@/components/auth/SignOutButton";
import { cn } from "@/lib/utils";
import { Sheet, SheetContent } from "@/components/ui/sheet";
import { Avatar, AvatarImage, AvatarFallback } from "@/components/ui/avatar";
import { useUserStore } from "@/store/userStore";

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
    if (parts.length >= 2)
      return (parts[0][0] + parts[parts.length - 1][0]).toUpperCase();
    if (parts[0].length) return parts[0].slice(0, 2).toUpperCase();
  }
  if (email && typeof email === "string")
    return email.slice(0, 2).toUpperCase();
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
            <Icon
              className={cn(
                "w-5 h-5 shrink-0",
                isActive ? "text-primary" : "text-[#475467]",
              )}
            />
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
  const { user: storedUser } = useUserStore();
  const user = storedUser || session?.user;
  const initials = getInitials(user?.name, user?.email);

  const sidebarContent = (
    <div className="flex flex-col h-full">
      <div className="shrink-0 px-6 py-4 boredr border-b border-slate-100">
        <Link
          href="/admin"
          onClick={onLinkClick}
          className="flex flex-col items-center gap-3 text-center"
        >
          <div className="flex items-center relative w-full ">
            <Image
              src="/images/logo.png"
              alt=""
              width={40}
              height={40}
              className="size-10 object-contain shrink-0"
            />
            <span className="text-lg font-bold tracking-tight ">
              <span className="text-muted-foreground/80">Khidmat</span>
              <span className="text-primary">einsaniyat</span>
            </span>
          </div>
          {/* <span className="text-[#667085] text-[10px] font-bold uppercase tracking-[0.15em]">Admin Panel</span> */}
        </Link>
      </div>
      
      <nav
        className="flex flex-col flex-1 px-4 py-4 min-h-0"
        aria-label="Admin"
      >
        <NavLinks pathname={pathname} onLinkClick={onLinkClick} />
      </nav>

      <div className="shrink-0 p-4 border-t border-slate-100">
        <div className="flex items-center gap-3 px-2 py-1 mb-3">
          <Avatar className="h-10 w-10 shrink-0 rounded-full border shadow-sm">
            {user?.image ? (
              <AvatarImage
                src={user.image}
                alt=""
                className="object-cover"
              />
            ) : null}
            <AvatarFallback className="bg-primary text-white text-xs font-bold">
              {initials}
            </AvatarFallback>
          </Avatar>
          <div className="min-w-0 flex-1 ">
            <p className="text-sm font-bold text-[#101828] truncate">
              {user?.name || "Admin"}
            </p>
            <p className="text-[11px] font-medium text-[#667085]">
              Senior Admin
            </p>
          </div>
        </div>

        <button
          type="button"
          onClick={() => {
            onLinkClick?.();
            handleSignOut();
          }}
          className="cursor-pointer w-full inline-flex items-center justify-center gap-2 rounded-xl bg-primary text-white text-sm font-semibold py-2.5 shadow-sm hover:bg-primary/90 transition-colors"
        >
          <LogOut className="w-4 h-4" />
          <span>Sign out</span>
        </button>
      </div>
    </div>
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
