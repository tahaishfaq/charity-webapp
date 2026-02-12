"use client";

import { useState } from "react";
import { X } from "lucide-react";

export function TopBar() {
    const [isVisible, setIsVisible] = useState(true);

    if (!isVisible) return null;

    return (
        <div className="bg-[#FF553E] text-white py-2 px-4 text-center relative z-50">
            <div className="container mx-auto flex items-center justify-center text-[13px] md:text-sm font-medium tracking-wide">
                <p className="flex items-center gap-1">
                    Join our Monthly Giving Program — A little each month brings lasting change.
                    <a href="#" className="underline decoration-white/50 hover:decoration-white font-bold ml-1">
                        Become a supporter today.
                    </a>
                </p>
            </div>
            <button
                onClick={() => setIsVisible(false)}
                className="absolute right-4 top-1/2 -translate-y-1/2 p-1 hover:bg-black/10 rounded-full transition-colors"
                aria-label="Close notification"
            >
                <X className="w-4 h-4" />
            </button>
        </div>
    );
}
