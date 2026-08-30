"use client";

import { useEffect, useRef } from "react";

/**
 * Scroll-linked reading fill. The text renders in full ink; once mounted
 * (and motion is allowed) the wrapper gets the `reading` class, which drops
 * every word to a faint gray, and scrolling lights words back up in order,
 * tracking how far the paragraph has travelled through the viewport.
 *
 * Progress runs from the paragraph's top crossing 88% of the viewport to it
 * reaching 38%, so the fill completes while the text is centre-stage. Word
 * classes are toggled directly on the DOM: this is a purely visual, high-
 * frequency update with nothing for React to re-render.
 */
export function ReadingText({
  text,
  className = "",
}: {
  text: string;
  className?: string;
}) {
  const ref = useRef<HTMLParagraphElement>(null);
  const words = text.split(" ");

  useEffect(() => {
    const el = ref.current;
    if (!el) return;
    if (window.matchMedia("(prefers-reduced-motion: reduce)").matches) return;

    const spans = Array.from(el.querySelectorAll<HTMLElement>("[data-w]"));
    el.classList.add("reading");
    let lit = 0;
    let raf = 0;

    const update = () => {
      raf = 0;
      const rect = el.getBoundingClientRect();
      const vh = window.innerHeight;
      const start = vh * 0.88;
      const end = vh * 0.38;
      const p = Math.min(1, Math.max(0, (start - rect.top) / (start - end)));
      const target = Math.round(p * spans.length);
      if (target === lit) return;
      const [from, to] = target > lit ? [lit, target] : [target, lit];
      for (let i = from; i < to; i++) {
        spans[i].classList.toggle("lit", i < target);
      }
      lit = target;
    };

    const onScroll = () => {
      if (!raf) raf = requestAnimationFrame(update);
    };

    update();
    window.addEventListener("scroll", onScroll, { passive: true });
    window.addEventListener("resize", onScroll, { passive: true });
    return () => {
      window.removeEventListener("scroll", onScroll);
      window.removeEventListener("resize", onScroll);
      if (raf) cancelAnimationFrame(raf);
    };
  }, []);

  return (
    <p ref={ref} className={className}>
      {words.map((word, i) => (
        <span key={i} data-w="">
          {word}
          {i < words.length - 1 ? " " : ""}
        </span>
      ))}
    </p>
  );
}
