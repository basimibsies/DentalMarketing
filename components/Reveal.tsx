"use client";

import { useEffect, useRef, type ReactNode } from "react";

/**
 * Scroll-triggered entrance wrapper. Adds `reveal-in` once the block enters
 * the viewport; descendants marked `.rv` / `.rv-pop` (see globals.css) then
 * play their staggered transitions, timed by an inline `--rvd` delay.
 *
 * The class is added straight to the DOM node rather than through state:
 * the entrance is a one-way, purely visual event, so there is nothing for
 * React to re-render. Anyone asking for reduced motion gets the finished
 * state immediately, both here and in the stylesheet, so nothing depends
 * on this script to be seen.
 */
export function Reveal({
  children,
  className = "",
}: {
  children: ReactNode;
  className?: string;
}) {
  const ref = useRef<HTMLDivElement>(null);

  useEffect(() => {
    const el = ref.current;
    if (!el) return;
    if (
      window.matchMedia("(prefers-reduced-motion: reduce)").matches ||
      !("IntersectionObserver" in window)
    ) {
      el.classList.add("reveal-in");
      return;
    }
    const observer = new IntersectionObserver(
      (entries) => {
        if (entries.some((entry) => entry.isIntersecting)) {
          el.classList.add("reveal-in");
          observer.disconnect();
        }
      },
      { threshold: 0.25 },
    );
    observer.observe(el);
    return () => observer.disconnect();
  }, []);

  return (
    <div ref={ref} className={`reveal ${className}`}>
      {children}
    </div>
  );
}
