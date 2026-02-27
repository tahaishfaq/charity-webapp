"use client";

import Link from "next/link";
import { useSession } from "next-auth/react";
import { Menu, User, LogOut, Bell } from "lucide-react";
import { handleSignOut } from "@/components/auth/SignOutButton";
import { Button } from "@/components/ui/button";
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
import { useUserStore } from "@/store/userStore";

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
  const { user: storedUser } = useUserStore();
  const user = storedUser || session?.user;
  const initials = getInitials(user?.name, user?.email);

  return (
    <header className="shrink-0 w-full h-[72px] border-b border-slate-100 bg-white px-4 md:px-8 flex items-center justify-between gap-4">
      <div className="flex items-center gap-3 shrink-0 md:w-0 md:overflow-hidden">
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

      <div className="flex items-center gap-3 shrink-0 ">
        <Button
          size="icon"
          variant="ghost"
          className="relative cursor-pointer"
          aria-label="Notifications"
        >
          <Bell className="w-5 h-5" />
          <span className="absolute top-2 right-2 w-2 h-2 bg-primary border-2 border-white rounded-full" />
        </Button>
        

        <DropdownMenu>
          <DropdownMenuTrigger asChild>
            <Button
              variant="ghost"
              size="icon"
              className="rounded-full h-10 w-10 shrink-0 border shadow-sm overflow-hidden cursor-pointer"
            >
              <Avatar className="h-full w-full rounded-full">
                {user?.image ? (
                  <AvatarImage src={user.image} alt="" className="object-cover" />
                ) : null}
                <AvatarFallback className="text-xs font-bold bg-primary text-white">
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
                    {user?.name || "Admin"}
                  </p>
                  <p className="text-xs text-[#667085] truncate">
                    {user?.email}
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
