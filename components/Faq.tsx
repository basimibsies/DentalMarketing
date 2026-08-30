"use client";

import { useState } from "react";

/**
 * One-open-at-a-time accordion, one white card per question. The reveal is
 * a grid-rows transition (0fr to 1fr), so closed answers take no space and
 * no JS measures heights. The first question starts open so the column
 * reads as content, not chrome.
 */
export function Faq({ items }: { items: { q: string; a: string }[] }) {
  const [open, setOpen] = useState<number | null>(0);

  return (
    <div className="space-y-4">
      {items.map((faq, i) => (
        <div
          key={faq.q}
          className="rounded-2xl bg-white shadow-[0_1px_3px_rgba(7,6,40,0.05)] ring-1 ring-ink/5"
        >
          <button
            type="button"
            aria-expanded={open === i}
            onClick={() => setOpen(open === i ? null : i)}
            className="flex w-full cursor-pointer items-center justify-between gap-6 rounded-2xl px-6 py-5 text-left sm:px-7"
          >
            <span className="text-base font-medium text-ink sm:text-lg">
              {faq.q}
            </span>
            <svg
              aria-hidden="true"
              className="h-5 w-5 shrink-0 text-ink/60"
              viewBox="0 0 20 20"
              fill="none"
              stroke="currentColor"
              strokeWidth="1.75"
            >
              <path
                strokeLinecap="round"
                d="M4 10h12"
              />
              <path
                strokeLinecap="round"
                d="M10 4v12"
                className={`origin-center transition-all duration-300 ${
                  open === i ? "rotate-90 opacity-0" : ""
                }`}
              />
            </svg>
          </button>
          <div
            className={`grid transition-[grid-template-rows,opacity] duration-300 ease-out ${
              open === i
                ? "grid-rows-[1fr] opacity-100"
                : "grid-rows-[0fr] opacity-0"
            }`}
          >
            <div className="overflow-hidden">
              <p className="px-6 pb-6 leading-relaxed text-ink/60 sm:px-7">
                {faq.a}
              </p>
            </div>
          </div>
        </div>
      ))}
    </div>
  );
}
