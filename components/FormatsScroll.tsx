"use client";

import { useEffect, useRef, useState } from "react";
import { LogoMark } from "@/components/Logo";
import { FormatCard } from "@/components/Mocks";

type Card = { key: string; label: string; line1: string; line2: string };

/** spread offsets from the stage centre, in px at full width */
const SPREAD: Record<string, [number, number]> = {
  era: [-480, -10],
  paper: [-280, -215],
  portal: [330, -205],
  card: [480, 40],
  check: [-180, 215],
};

/** static positions for the reduced-motion fallback */
const STATIC_SPOTS = [
  "left-[4%] top-[34%]",
  "left-[22%] top-[2%]",
  "right-[6%] top-[8%]",
  "right-[2%] bottom-[18%]",
  "left-[14%] bottom-[4%]",
];

const clamp = (v: number) => Math.min(1, Math.max(0, v));
const ease = (x: number) =>
  x < 0.5 ? 4 * x * x * x : 1 - Math.pow(-2 * x + 2, 3) / 2;

/**
 * The pinned formats sequence. The wrapper is tall; the stage inside sticks
 * to the viewport, and scroll progress through the wrapper drives three
 * acts: the cards converge into the brand tile, the tile fades away, and
 * the closing line fades up in its place.
 * The tile's transform is owned entirely by this handler (no translate
 * utility classes: Tailwind v4's translate utilities set the native CSS
 * `translate` property, which would stack with the inline transform and
 * push the tile off the point the cards converge on). Styles are written
 * straight to the DOM from a rAF-throttled scroll handler; React renders
 * once.
 */
export function FormatsScroll({ cards, note }: { cards: Card[]; note: string }) {
  const [reduced, setReduced] = useState(false);
  const wrapRef = useRef<HTMLDivElement>(null);
  const cardRefs = useRef<(HTMLDivElement | null)[]>([]);
  const iconRef = useRef<HTMLDivElement>(null);
  const glowRef = useRef<HTMLDivElement>(null);
  const textRef = useRef<HTMLParagraphElement>(null);

  useEffect(() => {
    if (window.matchMedia("(prefers-reduced-motion: reduce)").matches) {
      setReduced(true);
      return;
    }
    const wrap = wrapRef.current;
    if (!wrap) return;
    let raf = 0;

    const update = () => {
      raf = 0;
      const rect = wrap.getBoundingClientRect();
      const vh = window.innerHeight;
      const p = clamp(-rect.top / (rect.height - vh));
      const f = Math.min(1, Math.max(0.55, (window.innerWidth - 120) / 1000));

      cards.forEach((card, i) => {
        const el = cardRefs.current[i];
        if (!el) return;
        const [sx, sy] = SPREAD[card.key] ?? [0, 0];
        const e = ease(clamp((p - i * 0.025) / 0.5));
        const tx = sx * f * (1 - e);
        const ty = sy * f * (1 - e);
        const sc = 1 - 0.7 * e;
        el.style.transform = `translate(calc(-50% + ${tx}px), calc(-50% + ${ty}px)) scale(${sc})`;
        el.style.opacity = String(e < 0.85 ? 1 : Math.max(0, (1 - e) / 0.15));
      });

      // the tile swells slightly as it absorbs the cards, then fades away
      const swell = 1 + 0.06 * clamp(p / 0.55);
      const q = clamp((p - 0.56) / 0.15);
      if (iconRef.current) {
        iconRef.current.style.transform = `translate(-50%, -50%) scale(${swell * (1 - 0.2 * q)})`;
        iconRef.current.style.opacity = String(1 - q);
      }
      if (glowRef.current) glowRef.current.style.opacity = String(1 - q);

      // once the tile is gone, the closing line takes the stage
      const t = clamp((p - 0.74) / 0.16);
      if (textRef.current) {
        textRef.current.style.opacity = String(t);
        textRef.current.style.transform = `translate(-50%, calc(-50% + ${24 * (1 - t)}px))`;
      }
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
  }, [cards, reduced]);

  if (reduced) {
    return (
      <div>
        <div className="relative mx-auto h-[480px] max-w-4xl">
          <div
            className="absolute inset-0 rounded-full bg-purple/10 blur-3xl"
            aria-hidden="true"
          />
          <div className="absolute top-1/2 left-1/2 -translate-x-1/2 -translate-y-1/2">
            <Tile />
          </div>
          {cards.map((card, i) => (
            <FormatCard
              key={card.key}
              label={card.label}
              line1={card.line1}
              line2={card.line2}
              icon={card.key}
              className={`absolute ${STATIC_SPOTS[i]}`}
            />
          ))}
        </div>
        <p className="mt-14 text-center text-[15px] text-ink/60">{note}</p>
      </div>
    );
  }

  return (
    <div ref={wrapRef} className="relative h-[300vh]">
      <div className="sticky top-0 flex h-screen items-center justify-center overflow-hidden">
        <div
          ref={glowRef}
          className="absolute top-1/2 left-1/2 h-[560px] w-[560px] -translate-x-1/2 -translate-y-1/2 rounded-full bg-purple/10 blur-3xl"
          aria-hidden="true"
        />

        {cards.map((card, i) => {
          const [sx, sy] = SPREAD[card.key] ?? [0, 0];
          return (
            <div
              key={card.key}
              ref={(el) => {
                cardRefs.current[i] = el;
              }}
              className="absolute top-1/2 left-1/2 will-change-transform"
              style={{
                transform: `translate(calc(-50% + ${sx}px), calc(-50% + ${sy}px))`,
              }}
            >
              <FormatCard
                label={card.label}
                line1={card.line1}
                line2={card.line2}
                icon={card.key}
                drift={false}
                big
              />
            </div>
          );
        })}

        <div
          ref={iconRef}
          className="absolute top-1/2 left-1/2 will-change-transform"
          style={{ transform: "translate(-50%, -50%)" }}
        >
          <Tile />
        </div>

        <p
          ref={textRef}
          className="t-statement absolute top-1/2 left-1/2 w-full max-w-2xl px-6 text-center text-ink"
          style={{ opacity: 0, transform: "translate(-50%, calc(-50% + 24px))" }}
        >
          {note}
        </p>
      </div>
    </div>
  );
}

/** the brand tile the cards pull into */
function Tile() {
  return (
    <div className="flex h-40 w-40 items-center justify-center rounded-[4rem] bg-purple shadow-[0_35px_90px_rgba(81,79,238,0.5)]">
      <LogoMark mono className="h-[4.5rem] w-auto text-white" />
    </div>
  );
}
