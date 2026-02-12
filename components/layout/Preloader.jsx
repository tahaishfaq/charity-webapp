"use client";

import { useState, useEffect } from "react";
import Image from "next/image";

const R = 38;
const C = 2 * Math.PI * R;

export function Preloader() {
    const [visible, setVisible] = useState(true);
    const [mounted, setMounted] = useState(true);

    useEffect(() => {
        const minimumTime = 800;
        const start = Date.now();

        function hidePreloader() {
            const elapsed = Date.now() - start;
            const remaining = Math.max(0, minimumTime - elapsed);
            setTimeout(() => {
                setVisible(false);
                setTimeout(() => setMounted(false), 500);
            }, remaining);
        }

        if (document.readyState === "complete") {
            hidePreloader();
        } else {
            window.addEventListener("load", hidePreloader);
            return () => window.removeEventListener("load", hidePreloader);
        }
    }, []);

    if (!mounted) return null;

    return (
        <div
            className="fixed inset-0 z-100 flex flex-col items-center justify-center bg-white transition-opacity duration-500 ease-out"
            style={{
                opacity: visible ? 1 : 0,
                pointerEvents: visible ? "auto" : "none",
            }}
            aria-hidden="true"
        >
            <div className="relative flex items-center justify-center">
                <svg
                    className="absolute -rotate-90"
                    width={96}
                    height={96}
                >
                    <circle
                        cx="48"
                        cy="48"
                        r={R}
                        fill="none"
                        stroke="currentColor"
                        strokeWidth="3"
                        className="text-primary/15"
                    />
                    <circle
                        cx="48"
                        cy="48"
                        r={R}
                        fill="none"
                        stroke="currentColor"
                        strokeWidth="3"
                        strokeDasharray={C}
                        strokeDashoffset={239}
                        strokeLinecap="round"
                        className="text-primary preloader-ring-progress"
                    />
                </svg>
                <Image
                    src="/images/logo.png"
                    alt=""
                    width={64}
                    height={64}
                    className="h-16 w-16 object-contain"
                />
            </div>
        </div>
    );
}
