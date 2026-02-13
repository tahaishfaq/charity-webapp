"use client";

import { useEffect, useRef } from "react";
import { usePathname } from "next/navigation";

export function LocomotiveScroll({ children }) {
  const scrollRef = useRef(null);
  const pathname = usePathname();

  useEffect(() => {
    let cancelled = false;

    const init = async () => {
      const LocomotiveScroll = (await import("locomotive-scroll")).default;
      if (cancelled) return;
      const instance = new LocomotiveScroll({
        lenisOptions: {
          duration: 1.2,
          easing: (t) => Math.min(1, 1.001 - Math.pow(2, -10 * t)),
          smoothWheel: true,
        },
      });
      if (cancelled) {
        instance.destroy();
        return;
      }
      scrollRef.current = instance;
    };

    init();

    return () => {
      cancelled = true;
      if (scrollRef.current) {
        scrollRef.current.destroy();
        scrollRef.current = null;
      }
    };
  }, []);

  useEffect(() => {
    if (!scrollRef.current) return;
    const id = setTimeout(() => {
      scrollRef.current?.resize?.();
    }, 150);
    return () => clearTimeout(id);
  }, [pathname]);

  return children;
}
