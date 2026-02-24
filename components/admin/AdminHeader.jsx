"use client";

import Link from "next/link";
import { useSession } from "next-auth/react";
import { usePathname, useRouter, useSearchParams } from "next/navigation";
import { useCallback, useEffect, useState } from "react";
import { Menu, User, LogOut, Search, Plus, Bell } from "lucide-react";
import { handleSignOut } from "@/components/auth/SignOutButton";
import { Button } from "@/components/ui/button";
import { Input } from "@/components/ui/input";
import { Avatar, AvatarImage, AvatarFallback } from "@/components/ui/avatar";
import {
  DropdownMenu,
  DropdownMenuContent,
  DropdownMenuGroup,
  DropdownMenuItem,
  DropdownMenuLabel,
  DropdownMenuSeparator,
  DropdownMenuTrigger,
} from "@/components/ui/dropdown-menu";
import { cn } from "@/lib/utils";

const PAGE_TITLES = {
  "/admin": "Dashboard Overview",
  "/admin/campaigns": "Campaign Management",
  "/admin/users": "Volunteer Management",
  "/admin/donations": "Donation Management",
  "/admin/settings": "Settings",
};

function getPageTitle(pathname) {
  if (PAGE_TITLES[pathname]) return PAGE_TITLES[pathname];
  if (pathname?.startsWith("/admin/campaigns/new")) return "New Campaign";
  if (pathname?.startsWith("/admin/campaigns/") && pathname.includes("/edit")) return "Edit Campaign";
  return "Admin";
}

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

export function AdminHeader({ onMenuClick }) {
  const { data: session } = useSession();
  const initials = getInitials(session?.user?.name, session?.user?.email);

  return (
    <header className="shrink-0 w-full h-[72px] border-b border-slate-100 bg-white px-4 md:px-8 flex items-center justify-between gap-4">
      <div className="flex items-center gap-3">
        <Button
          variant="ghost"
          size="icon"
          className="md:hidden shrink-0"
          aria-label="Open menu"
          onClick={onMenuClick}
        >
          <Menu className="w-6 h-6" />
        </Button>
      </div>

      <div className="flex items-center gap-3 shrink-0">
        <button
          type="button"
          className="relative p-2 rounded-xl text-[#667085] hover:bg-slate-50 hover:text-[#101828] transition-all"
          aria-label="Notifications"
        >
          <Bell className="w-5 h-5" />
          <span className="absolute top-2 right-2 w-2 h-2 bg-primary border-2 border-white rounded-full" />
        </button>

        <DropdownMenu>
          <DropdownMenuTrigger asChild>
            <Button
              variant="ghost"
              size="icon"
              className="rounded-full h-10 w-10 shrink-0 border-2 border-slate-50 shadow-sm overflow-hidden"
            >
              <Avatar className="h-full w-full rounded-full">
                {session?.user?.image ? (
                  <AvatarImage src={session.user.image} alt="" className="object-cover" />
                ) : null}
                <AvatarFallback className="text-xs font-bold bg-primary/60 text-white">
                  {initials}
                </AvatarFallback>
              </Avatar>
            </Button>
          </DropdownMenuTrigger>
          <DropdownMenuContent align="end" className="w-56 mt-2 rounded-xl">
            <DropdownMenuGroup>
              <DropdownMenuLabel className="font-normal p-3">
                <div className="flex flex-col gap-0.5">
                  <p className="text-sm font-bold text-[#101828] truncate">
                    {session?.user?.name || "Admin"}
                  </p>
                  <p className="text-xs text-[#667085] truncate">
                    {session?.user?.email}
                  </p>
                </div>
              </DropdownMenuLabel>
            </DropdownMenuGroup>
            <DropdownMenuSeparator />
            <DropdownMenuItem asChild className="rounded-lg m-1">
              <Link
                href="/"
                target="_blank"
                rel="noopener noreferrer"
                className="flex items-center gap-2 cursor-pointer font-medium"
              >
                View site
              </Link>
            </DropdownMenuItem>
            <DropdownMenuItem asChild className="rounded-lg m-1">
              <Link
                href="/admin/settings"
                className="flex items-center gap-2 cursor-pointer font-medium"
              >
                <User className="w-4 h-4" />
                Settings
              </Link>
            </DropdownMenuItem>
            <DropdownMenuSeparator />
            <DropdownMenuItem
              onSelect={(e) => {
                e.preventDefault();
                handleSignOut();
              }}
              className="flex items-center gap-2 cursor-pointer font-medium text-destructive focus:text-destructive rounded-lg m-1"
            >
              <LogOut className="w-4 h-4" />
              Sign out
            </DropdownMenuItem>
          </DropdownMenuContent>
        </DropdownMenu>
      </div>
    </header>
  );
}
