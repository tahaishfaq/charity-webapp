"use client";

import Link from "next/link";
import { useSession } from "next-auth/react";
import { Menu, User, LogOut, ChevronDown } from "lucide-react";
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
import { cn } from "@/lib/utils";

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

export function DashboardHeader({ onMenuClick }) {
  const { data: session } = useSession();
  const initials = getInitials(session?.user?.name, session?.user?.email);

  return (
    <header className="shrink-0 w-full h-16 border-b border-border bg-white px-4 md:px-6 flex justify-between items-center">
      <div className="flex items-center ">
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
      <div className="flex items-center justify-end  ">
        <DropdownMenu>
          <DropdownMenuTrigger asChild>
            <Button
              variant="outline"
              className={cn(
                "flex items-center gap-2 h-11 justify-end rounded-full border-border bg-muted/50 hover:bg-muted",
              )}
            >
              <Avatar className="h-8 w-8 shrink-0 rounded-full border border-border">
                {session?.user?.image ? <AvatarImage src={session.user.image} alt="" className="object-cover" /> : null}
                <AvatarFallback className="text-sm font-bold">
                  {initials}
                </AvatarFallback>
              </Avatar>
              <span className="hidden sm:inline text-sm font-medium text-secondary truncate max-w-24">
                {session?.user?.name || session?.user?.email || "Account"}
              </span>
              <ChevronDown className="w-4 h-4 text-muted-foreground shrink-0" />
            </Button>
          </DropdownMenuTrigger>
          <DropdownMenuContent align="end" className="w-56">
            <DropdownMenuGroup>
              <DropdownMenuLabel className="font-normal">
                <div className="flex flex-col gap-0.5">
                  <p className="text-sm font-medium text-secondary truncate">
                    {session?.user?.name || "User"}
                  </p>
                  <p className="text-xs text-muted-foreground truncate">
                    {session?.user?.email}
                  </p>
                </div>
              </DropdownMenuLabel>
            </DropdownMenuGroup>
            <DropdownMenuSeparator />
            <DropdownMenuItem asChild>
              <Link
                href="/dashboard/settings"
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
