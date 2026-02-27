"use client";

import * as React from "react";
import Link from "next/link";
import Image from "next/image";
import { useSession } from "next-auth/react";
import { Menu, UserRound, LogOut } from "lucide-react";
import { Button } from "@/components/ui/button";
import { Sheet, SheetContent, SheetTrigger } from "@/components/ui/sheet";
import { Avatar, AvatarFallback, AvatarImage } from "@/components/ui/avatar";
import {
  NavigationMenu,
  NavigationMenuContent,
  NavigationMenuItem,
  NavigationMenuLink,
  NavigationMenuList,
  NavigationMenuTrigger,
  navigationMenuTriggerStyle,
} from "@/components/ui/navigation-menu";
import { cn } from "@/lib/utils";
import { AuthModal } from "@/components/auth/AuthModal";
import { handleSignOut } from "@/components/auth/SignOutButton";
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

const Logo = () => (
  <Link href="/" className="flex items-center gap-1.5">
    <Image
      src="/images/logo.png"
      alt=""
      width={48}
      height={48}
      className="size-12 object-contain shrink-0"
    />
    <span className="text-xl md:text-2xl font-bold tracking-tight [font-family:var(--font-logo)] [font-weight:800]">
      <span className="text-muted-foreground/80">Khidmat</span>
      <span className="text-primary">einsaniyat</span>
    </span>
  </Link>
);

const NavItems = [
  { name: "Home", href: "/" },
  { name: "About Us", href: "/about" },
  { name: "Donations", href: "/donations" },
  { name: "FAQ", href: "/#faq" },
  { name: "Contact", href: "/contact" },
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

export function Header() {
  const [isScrolled, setIsScrolled] = React.useState(false);
  const { data: session } = useSession();
  const { user: storedUser, mergeUser } = useUserStore();
  const user = storedUser || session?.user;
  const initials = getInitials(user?.name, user?.email);

  React.useEffect(() => {
    const handleScroll = () => {
      setIsScrolled(window.scrollY > 50);
    };
    window.addEventListener("scroll", handleScroll);
    return () => window.removeEventListener("scroll", handleScroll);
  }, []);

  return (
    <header
      className={cn(
        "sticky top-0 z-50 w-full transition-all duration-300 -mb-24",
        isScrolled
          ? "bg-white/90 backdrop-blur-md shadow-sm py-3 border-border"
          : "bg-transparent py-5 border-border/50",
      )}
    >
      <div className="container mx-auto px-4 flex items-center justify-between">
        {/* Logo */}
        <Logo />

        {/* Desktop Navigation */}
        <div className="hidden lg:block">
          <NavigationMenu>
            <NavigationMenuList>
              {NavItems.map((item) => (
                <NavigationMenuItem key={item.name}>
                  <NavigationMenuLink asChild>
                    <Link
                      href={item.href}
                      className={cn(
                        navigationMenuTriggerStyle(),
                        "bg-transparent hover:bg-transparent text-base font-medium transition-colors hover:text-primary focus:bg-transparent",
                      )}
                    >
                      {item.name}
                    </Link>
                  </NavigationMenuLink>
                </NavigationMenuItem>
              ))}
            </NavigationMenuList>
          </NavigationMenu>
        </div>

        {/* Desktop Actions */}
        <div className="hidden lg:flex items-center gap-3">
          {user ? (
            <DropdownMenu>
              <DropdownMenuTrigger asChild>
                <Button
                  variant="ghost"
                  size="icon"
                  className="rounded-full h-10 w-10 shrink-0 border border-slate-100 shadow-sm overflow-hidden"
                  aria-label="Account menu"
                >
                  <Avatar className="h-full w-full rounded-full">
                    {user.image ? (
                      <AvatarImage
                        src={user.image}
                        alt={user.name || ""}
                        className="object-cover"
                      />
                    ) : null}
                    <AvatarFallback className="bg-primary/80 text-secondary-foreground text-xs font-bold">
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
                        {user.name || "User"}
                      </p>
                      <p className="text-xs text-[#667085] truncate">
                        {user.email}
                      </p>
                    </div>
                  </DropdownMenuLabel>
                </DropdownMenuGroup>
                <DropdownMenuSeparator />
                <DropdownMenuItem asChild className="rounded-lg m-1">
                  <Link
                    href="/dashboard"
                    className="flex items-center gap-2 cursor-pointer font-medium"
                  >
                    <UserRound className="w-4 h-4" />
                    Dashboard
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
          ) : (
            <AuthModal
              trigger={
                <Button
                  variant="ghost"
                  size="icon"
                  className="text-muted-foreground hover:text-foreground hover:bg-transparent size-10"
                >
                  <UserRound className="size-5" />
                </Button>
              }
            />
          )}
          <Button
            size="lg"
            className="rounded-full font-bold bg-primary hover:bg-primary/90 text-white text-sm shadow-sm"
          >
            <Link href="/donate">Donate</Link>
          </Button>
        </div>

        {/* Mobile Toggle */}
        <div className="lg:hidden flex items-center gap-2">
          <Sheet>
            <SheetTrigger asChild>
              <Button variant="ghost" size="icon">
                <Menu className="w-6 h-6" />
              </Button>
            </SheetTrigger>
            <SheetContent side="right">
              <div className="flex flex-col gap-6 mt-10">
                <Logo />
                <nav className="flex flex-col gap-4">
                  {NavItems.map((item) => (
                    <Link
                      key={item.name}
                      href={item.href}
                      className="text-lg font-medium hover:text-primary transition-colors"
                    >
                      {item.name}
                    </Link>
                  ))}
                </nav>
                <div className="mt-4">
                  <Button
                    className="w-full rounded-full font-bold bg-primary hover:bg-primary/90 text-white"
                    asChild
                  >
                    <Link href="/donate">Donate</Link>
                  </Button>
                </div>
              </div>
            </SheetContent>
          </Sheet>
        </div>
      </div>
    </header>
  );
}
