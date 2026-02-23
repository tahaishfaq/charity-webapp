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
  "/admin": "Dashboard",
  "/admin/campaigns": "Campaign Management",
  "/admin/users": "Users",
  "/admin/donations": "Donations",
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
  const pathname = usePathname();
  const router = useRouter();
  const searchParams = useSearchParams();
  const q = searchParams.get("q") ?? "";
  const [searchValue, setSearchValue] = useState(q);
  const title = getPageTitle(pathname);

  useEffect(() => setSearchValue(q), [q]);

  const handleSearch = useCallback(
    (e) => {
      e.preventDefault();
      const params = new URLSearchParams(searchParams.toString());
      if (searchValue.trim()) params.set("q", searchValue.trim());
      else params.delete("q");
      router.push(`${pathname}${params.toString() ? `?${params.toString()}` : ""}`);
    },
    [pathname, searchValue, router, searchParams]
  );

  const showSearch = ["/admin/campaigns", "/admin/users", "/admin/donations"].includes(pathname);
  const isCampaigns = pathname === "/admin/campaigns";
  const searchPlaceholder = isCampaigns ? "Search campaigns..." : "Search…";

  return (
    <header className="shrink-0 w-full h-16 border-b border-border bg-white px-4 md:px-6 flex items-center gap-3 md:gap-6">
      <Button
        variant="ghost"
        size="icon"
        className="md:hidden shrink-0"
        aria-label="Open menu"
        onClick={onMenuClick}
      >
        <Menu className="w-6 h-6" />
      </Button>
      <h1 className="text-xl md:text-2xl font-heading font-bold text-secondary truncate min-w-0 flex-1 md:flex-none">
        {title}
      </h1>
      {showSearch && (
        <form onSubmit={handleSearch} className="hidden md:flex items-center flex-1 max-w-sm relative">
          <Search className="h-4 w-4 text-muted-foreground absolute left-3 pointer-events-none" />
          <Input
            type="search"
            placeholder={searchPlaceholder}
            value={searchValue}
            onChange={(e) => setSearchValue(e.target.value)}
            className="pl-9 h-10 bg-muted/50 border-border"
            aria-label="Search"
          />
        </form>
      )}
      <div className="flex items-center gap-2 shrink-0">
        {isCampaigns && (
          <Button asChild className="bg-primary hover:bg-primary/90 text-primary-foreground font-semibold rounded-lg">
            <Link href="/admin/campaigns/new">
              <Plus className="w-4 h-4 mr-1.5" />
              Create New Campaign
            </Link>
          </Button>
        )}
        <button type="button" className="p-2 rounded-lg text-muted-foreground hover:bg-muted hover:text-secondary" aria-label="Notifications">
          <Bell className="w-5 h-5" />
        </button>
        <DropdownMenu>
          <DropdownMenuTrigger asChild>
            <Button variant="ghost" size="icon" className="rounded-full h-9 w-9 shrink-0">
              <Avatar className="h-9 w-9 rounded-full border-2 border-border">
                {session?.user?.image ? <AvatarImage src={session.user.image} alt="" className="object-cover" /> : null}
                <AvatarFallback className="text-sm font-bold bg-primary/20 text-primary">
                  {initials}
                </AvatarFallback>
              </Avatar>
            </Button>
          </DropdownMenuTrigger>
          <DropdownMenuContent align="end" className="w-56">
            <DropdownMenuGroup>
              <DropdownMenuLabel className="font-normal">
                <div className="flex flex-col gap-0.5">
                  <p className="text-sm font-medium text-secondary truncate">
                    {session?.user?.name || "Admin"}
                  </p>
                  <p className="text-xs text-muted-foreground truncate">
                    {session?.user?.email}
                  </p>
                </div>
              </DropdownMenuLabel>
            </DropdownMenuGroup>
            <DropdownMenuSeparator />
            <DropdownMenuItem asChild>
              <Link href="/" target="_blank" rel="noopener noreferrer" className="flex items-center gap-2 cursor-pointer">
                View site
              </Link>
            </DropdownMenuItem>
            <DropdownMenuItem asChild>
              <Link
                href="/admin/settings"
                className="flex items-center gap-2 cursor-pointer"
              >
                <User className="w-4 h-4" />
                Settings
              </Link>
            </DropdownMenuItem>
            <DropdownMenuItem onSelect={(e) => { e.preventDefault(); handleSignOut(); }} className="flex items-center gap-2 cursor-pointer">
              <LogOut className="w-4 h-4" />
              Sign out
            </DropdownMenuItem>
          </DropdownMenuContent>
        </DropdownMenu>
      </div>
    </header>
  );
}
