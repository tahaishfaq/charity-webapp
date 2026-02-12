"use client";

import * as React from "react";
import Link from "next/link";
import Image from "next/image";
import { Menu, Search, User } from "lucide-react";
import { Button } from "@/components/ui/button";
import {
    Sheet,
    SheetContent,
    SheetTrigger,
} from "@/components/ui/sheet";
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

const Logo = () => (
    <Link href="/" className="flex items-center">
        <Image
            src="/images/logo.png"
            alt="Khidmateinsaniyat"
            width={56}
            height={56}
            className="size-14 object-contain"
        />
    </Link>
);

const NavItems = [
    { name: "Home", href: "/" },
    { name: "About Us", href: "/about" },
    { name: "Donations", href: "/donations" },
    { name: "FAQ", href: "/#faq" },
    { name: "Contact", href: "/contact" },
];

export function Header() {
    const [isScrolled, setIsScrolled] = React.useState(false);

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
                "sticky top-0 z-50 w-full transition-all duration-300 -mb-24 border-b",
                isScrolled
                    ? "bg-white/90 backdrop-blur-md shadow-sm py-3 border-border"
                    : "bg-transparent py-5 border-border/50"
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
                                                "bg-transparent hover:bg-transparent text-base font-medium transition-colors hover:text-primary focus:bg-transparent"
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
                <div className="hidden lg:flex items-center gap-2">
                    <Button variant="ghost" size="icon" className="text-muted-foreground hover:text-foreground hover:bg-transparent size-10">
                        <Search className="w-5 h-5" />
                    </Button>
                    <AuthModal
                        trigger={
                            <Button variant="ghost" size="icon" className="text-muted-foreground hover:text-foreground hover:bg-transparent size-10">
                                <User className="w-5 h-5" />
                            </Button>
                        }
                    />
                    <Button className="rounded-full px-6 py-2.5 font-bold bg-primary hover:bg-primary/90 text-white text-sm shadow-sm" asChild>
                        <Link href="/donate">Donate</Link>
                    </Button>
                </div>

                {/* Mobile Toggle */}
                <div className="lg:hidden flex items-center gap-2">
                    <Button variant="ghost" size="icon" className="text-muted-foreground hover:bg-transparent size-10">
                        <Search className="w-5 h-5" />
                    </Button>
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
                                    <Button className="w-full rounded-full font-bold bg-primary hover:bg-primary/90 text-white" asChild>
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
