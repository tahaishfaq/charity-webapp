"use client";

import { useRef, useEffect, useState } from "react";
import { cn } from "@/lib/utils";

export function ScrollReveal({
  children,
  className,
  animation = "fade-up",
  delay = 0,
  duration = 600,
  threshold = 0.15,
  once = true,
}) {
  const ref = useRef(null);
  const [visible, setVisible] = useState(false);

  useEffect(() => {
    const el = ref.current;
    if (!el) return;
    const observer = new IntersectionObserver(
      ([entry]) => {
        if (entry.isIntersecting) {
          setVisible(true);
          if (once) observer.unobserve(el);
        } else if (!once) {
          setVisible(false);
        }
      },
      { threshold }
    );
    observer.observe(el);
    return () => observer.disconnect();
  }, [threshold, once]);

  const baseStyle = {
    transitionProperty: "opacity, transform",
    transitionDuration: `${duration}ms`,
    transitionTimingFunction: "cubic-bezier(0.16, 1, 0.3, 1)",
    transitionDelay: `${delay}ms`,
  };

  const hiddenStyles = {
    "fade-up": { opacity: 0, transform: "translateY(32px)" },
    "fade-in": { opacity: 0, transform: "none" },
    "fade-left": { opacity: 0, transform: "translateX(32px)" },
    "fade-right": { opacity: 0, transform: "translateX(-32px)" },
    "zoom-in": { opacity: 0, transform: "scale(0.95)" },
  };

  const visibleStyle = { opacity: 1, transform: "none" };

  return (
    <div
      ref={ref}
      className={cn(className)}
      style={{
        ...baseStyle,
        ...(visible ? visibleStyle : hiddenStyles[animation] || hiddenStyles["fade-up"]),
      }}
    >
      {children}
    </div>
  );
}
