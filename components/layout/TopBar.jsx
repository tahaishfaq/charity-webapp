"use client";

import { useState, useEffect } from "react";
import Link from "next/link";
import { usePathname } from "next/navigation";
import { X } from "lucide-react";
import { Button } from "@/components/ui/button";

const STORAGE_KEY = "topbar-dismissed";

export function TopBar() {
  const pathname = usePathname();
  const [isVisible, setIsVisible] = useState(false);

  useEffect(() => {
    if (pathname !== "/") return;
    const dismissed = localStorage.getItem(STORAGE_KEY);
    if (!dismissed) setIsVisible(true);
  }, [pathname]);

  if (pathname !== "/" || !isVisible) return null;

  function dismiss() {
    setIsVisible(false);
    localStorage.setItem(STORAGE_KEY, "1");
  }

  return (
    <div className="bg-[#FF553E] text-white py-2 px-4 text-center relative z-50">
      <div className="container mx-auto flex items-center justify-center text-[13px] md:text-sm font-medium tracking-wide">
        <p className="flex items-center gap-1">
          Join our Monthly Giving Program — A little each month brings lasting change.
          <Link href="/donate" className="underline decoration-white/50 hover:decoration-white font-bold ml-1">
            Become a supporter today.
          </Link>
        </p>
      </div>
      <Button
        variant="ghost"
        size="icon"
        onClick={dismiss}
        className="absolute right-4 top-1/2 -translate-y-1/2 text-white hover:bg-black/10 hover:text-white rounded-full"
        aria-label="Close notification"
      >
        <X className="w-4 h-4" />
      </Button>
    </div>
  );
}
