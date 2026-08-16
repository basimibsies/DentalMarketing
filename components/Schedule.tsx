"use client";

import { useEffect, useMemo, useRef, useState, useSyncExternalStore } from "react";
import { scheduleRows, type ScheduleRow } from "@/lib/schedule";

const REDUCED_MOTION = "(prefers-reduced-motion: reduce)";

function subscribeToMotionPreference(onChange: () => void) {
  const query = window.matchMedia(REDUCED_MOTION);
  query.addEventListener("change", onChange);
  return () => query.removeEventListener("change", onChange);
}

type OpenRow = Extract<ScheduleRow, { kind: "open" }>;

/** Open slots, in the order they book, with 2 o'clock last. */
const sequence = scheduleRows
  .map((row, index) => ({ row, index }))
  .filter((entry): entry is { row: OpenRow; index: number } => entry.row.kind === "open")
  .sort((a, b) => a.row.order - b.row.order);

const FIRST_DELAY = 900;
const STEP_DELAY = 750;

export function Schedule() {
  const [step, setStep] = useState(0);
  const [running, setRunning] = useState(false);
  const cardRef = useRef<HTMLDivElement>(null);

  const reduced = useSyncExternalStore(
    subscribeToMotionPreference,
    () => window.matchMedia(REDUCED_MOTION).matches,
    () => false,
  );

  // Someone who asked for less motion gets the finished schedule, not the show.
  const shown = reduced ? sequence.length : step;

  /** row index -> position in the booking sequence */
  const positions = useMemo(
    () => new Map(sequence.map((entry, position) => [entry.index, position])),
    [],
  );

  // Only start once the card is actually on screen.
  useEffect(() => {
    const el = cardRef.current;
    if (!el || reduced) return;
    const observer = new IntersectionObserver(
      (entries) => {
        if (entries.some((entry) => entry.isIntersecting)) {
          setRunning(true);
          observer.disconnect();
        }
      },
      { threshold: 0.35 },
    );
    observer.observe(el);
    return () => observer.disconnect();
  }, [reduced]);

  useEffect(() => {
    if (!running || reduced || step >= sequence.length) return;
    const timer = setTimeout(
      () => setStep((s) => s + 1),
      step === 0 ? FIRST_DELAY : STEP_DELAY,
    );
    return () => clearTimeout(timer);
  }, [running, reduced, step]);

  const stillOpen = sequence.length - shown;
  const booked = sequence
    .slice(0, shown)
    .reduce((sum, entry) => sum + entry.row.worth, 0);

  return (
    <div
      ref={cardRef}
      className="w-full max-w-[460px] overflow-hidden rounded-card border border-line bg-white shadow-[0_20px_48px_-32px_rgba(16,17,19,0.35)]"
    >
      <div className="flex items-baseline justify-between gap-3 border-b border-hairline px-5 py-4">
        <span className="text-[1rem] font-semibold tracking-[-0.01em] text-ink">
          Tuesday
        </span>
        <span className="text-[0.7rem] uppercase tracking-[0.1em] text-muted">
          Operatory 2
        </span>
      </div>

      <ol>
        {scheduleRows.map((row, index) => {
          const position = positions.get(index);
          const filled = position !== undefined && position < shown;

          return (
            <li
              key={row.time}
              className={[
                "grid grid-cols-[52px_minmax(0,1fr)_auto] items-center gap-3",
                "border-b border-l-[3px] border-b-hairline px-5 py-[10px] last:border-b-0",
                "transition-colors duration-500",
                row.kind === "booked" ? "border-l-line" : "",
                row.kind === "lunch" ? "border-l-transparent bg-surface/70" : "",
                row.kind === "open" && !filled ? "border-l-transparent" : "",
                filled
                  ? "border-l-accent bg-[linear-gradient(90deg,rgba(37,99,235,0.05),transparent_55%)]"
                  : "",
                filled && row.kind === "open" && row.hero && !reduced
                  ? "animate-flash"
                  : "",
              ].join(" ")}
            >
              <span className="text-[0.76rem] tabular-nums text-muted">{row.time}</span>

              {row.kind === "open" ? (
                <>
                  <span className="grid min-w-0">
                    <span
                      className={[
                        "col-start-1 row-start-1 justify-self-start rounded-md border border-dashed border-muted/50",
                        "bg-surface px-2.5 py-[3px] text-[0.68rem] font-medium uppercase tracking-[0.1em] text-muted",
                        "transition duration-300",
                        filled ? "-translate-y-1 opacity-0" : "",
                      ].join(" ")}
                    >
                      open
                    </span>
                    <span
                      className={[
                        "col-start-1 row-start-1 min-w-0 truncate text-[0.9rem] transition duration-[450ms]",
                        filled ? "translate-y-0 opacity-100" : "translate-y-[5px] opacity-0",
                      ].join(" ")}
                    >
                      <b className="font-semibold">{row.who}</b> · {row.label}
                    </span>
                  </span>
                  <span
                    className={[
                      "whitespace-nowrap rounded-full bg-accent-soft px-2.5 py-[3px]",
                      "text-[0.64rem] font-medium uppercase tracking-[0.05em] text-accent-deep",
                      "transition-opacity delay-100 duration-[450ms]",
                      filled ? "opacity-100" : "opacity-0",
                    ].join(" ")}
                  >
                    {row.source}
                  </span>
                </>
              ) : (
                <span
                  className={[
                    "truncate text-[0.9rem]",
                    row.kind === "lunch" ? "italic text-muted" : "text-ink",
                  ].join(" ")}
                >
                  {row.label}
                </span>
              )}
            </li>
          );
        })}
      </ol>

      <div className="flex items-center justify-between gap-3 border-t border-hairline bg-surface/70 px-5 py-3 text-[0.72rem] text-muted">
        <span aria-live="polite">
          <b className="font-semibold text-ink">{stillOpen}</b> slots open ·{" "}
          <b className="font-semibold text-ink">${booked.toLocaleString("en-US")}</b>{" "}
          booked production
        </span>
        {!reduced && (
          <button
            type="button"
            onClick={() => {
              setStep(0);
              setRunning(true);
            }}
            className="cursor-pointer rounded px-1 py-0.5 text-muted transition-colors hover:text-accent-deep"
          >
            ↺ replay
          </button>
        )}
      </div>
    </div>
  );
}
