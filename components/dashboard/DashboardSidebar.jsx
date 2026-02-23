"use client";

import Link from "next/link";
import Image from "next/image";
import { usePathname } from "next/navigation";
import { LayoutDashboard, Heart, User, LogOut } from "lucide-react";
import { handleSignOut } from "@/components/auth/SignOutButton";
import { cn } from "@/lib/utils";
import { Sheet, SheetContent } from "@/components/ui/sheet";
import { Button } from "@/components/ui/button";
import { Separator } from "@/components/ui/separator";

const links = [
  { href: "/dashboard", label: "Dashboard", icon: LayoutDashboard },
  { href: "/dashboard/donations", label: "My Donations", icon: Heart },
  { href: "/dashboard/settings", label: "Settings", icon: User },
];

function NavLinks({ pathname, onLinkClick }) {
  return (
    <div className="flex flex-col flex-1 space-y-2.5 min-h-0">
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
                ? "bg-primary/10 text-primary"
                : "text-muted-foreground hover:bg-muted/50 hover:text-secondary",
            )}
          >
            <Icon className="w-5 h-5 shrink-0" />
            {label}
          </Link>
        );
      })}
      <div className="mt-auto pt-4">
        <Separator className="mb-4" />
        <button
          type="button"
          onClick={() => { onLinkClick?.(); handleSignOut(); }}
          className="flex w-full items-center gap-3 rounded-lg px-3 py-2.5 text-sm font-medium text-muted-foreground hover:bg-muted/50 hover:text-secondary"
        >
          <LogOut className="w-5 h-5 shrink-0" />
          Sign out
        </button>
      </div>
    </div>
  );
}

export function DashboardSidebar({
  sheetOpen,
  onSheetOpenChange,
  onLinkClick,
}) {
  const pathname = usePathname();

  return (
    <>
      <Sheet open={sheetOpen} onOpenChange={onSheetOpenChange}>
        <SheetContent side="left" className="w-68 p-0">
          <div className="flex flex-col h-full">
            <div className="p-4 border-b border-border shrink-0">
              <Link
                href="/dashboard"
                onClick={onLinkClick}
                className="flex items-center gap-1"
              >
                <Image
                  src="/images/logo.png"
                  alt=""
                  width={32}
                  height={32}
                  className="object-contain"
                />
                <span className="text-base font-bold leading-tight [font-family:var(--font-logo)]">
                  <span className="text-muted-foreground/90">Khidmat</span>
                  <span className="text-primary">einsaniyat</span>
                </span>
              </Link>
            </div>
            <nav
              className="flex flex-col flex-1 p-4 min-h-0"
              aria-label="Dashboard"
            >
              <NavLinks pathname={pathname} onLinkClick={onLinkClick} />
            </nav>
          </div>
        </SheetContent>
      </Sheet>

      <aside className="hidden md:flex md:flex-col md:w-68 md:shrink-0 md:h-screen md:border-r md:border-border md:bg-white md:overflow-hidden">
        <div className="h-16 border-b border-border shrink-0 flex items-center justify-center">
          <Link href="/dashboard" className="flex items-center gap-2">
            <Image
              src="/images/logo.png"
              alt="Khidmateinsaniyat"
              width={36}
              height={36}
              className="object-contain shrink-0"
            />
            <span className="text-lg font-bold leading-tight [font-family:var(--font-logo)]">
              <span className="text-muted-foreground/90">Khidmat</span>
              <span className="text-primary">einsaniyat</span>
            </span>
          </Link>
        </div>
        <nav
          className="flex flex-col flex-1 p-4 min-h-0"
          aria-label="Dashboard"
        >
          <NavLinks pathname={pathname} />
        </nav>
      </aside>
    </>
  );
}
