"use client";

import Link from "next/link";
import { useEffect, useState } from "react";
import { Logo } from "@/components/Logo";
import { announcement, bookingHref, nav, site, type NavLink } from "@/lib/site";

/**
 * The announcement bar sits in normal flow and scrolls away. The nav is
 * sticky: laid over the dark hero it is transparent with white text, and
 * once the page moves it condenses into a floating white pill.
 */
export function SiteHeader({ links = nav }: { links?: NavLink[] }) {
  const [scrolled, setScrolled] = useState(false);

  useEffect(() => {
    const onScroll = () => setScrolled(window.scrollY > 24);
    onScroll();
    window.addEventListener("scroll", onScroll, { passive: true });
    return () => window.removeEventListener("scroll", onScroll);
  }, []);

  return (
    <>
      {/* announcement bar */}
      <div className="relative z-40 bg-ink text-white">
        <div className="mx-auto flex h-10 max-w-7xl items-center justify-center gap-3 px-4 text-xs sm:px-6 sm:text-sm">
          <span
            className="h-1.5 w-1.5 shrink-0 rounded-full bg-purple"
            aria-hidden="true"
          />
          <p className="truncate text-white/80">
            <span className="text-white">{announcement.lead}</span>{" "}
            <span className="hidden sm:inline">{announcement.rest}</span>
          </p>
          <a
            href={bookingHref}
            target="_blank"
            rel="noopener"
            className="hidden shrink-0 items-center gap-1 border-l border-white/20 pl-3 font-medium text-white transition-colors hover:text-white/70 sm:inline-flex"
          >
            {announcement.cta}
            <svg
              aria-hidden="true"
              className="h-3 w-3"
              viewBox="0 0 20 20"
              fill="none"
              stroke="currentColor"
              strokeWidth="2"
            >
              <path strokeLinecap="round" strokeLinejoin="round" d="M7 5l5 5-5 5" />
            </svg>
          </a>
        </div>
      </div>

      {/* sticky nav */}
      <header className="sticky top-0 z-50 px-3 pt-3 sm:px-5">
        <nav
          className={`mx-auto flex h-16 items-center justify-between rounded-full px-4 transition-all duration-300 sm:px-6 ${
            scrolled
              ? "max-w-[1150px] bg-white/60 text-ink shadow-[0_10px_35px_rgba(7,6,40,0.12)] ring-1 ring-white/60 backdrop-blur-2xl backdrop-saturate-150"
              : "max-w-7xl bg-transparent text-white"
          }`}
        >
          <Link
            href="/"
            className={`flex items-center no-underline transition-colors ${
              scrolled ? "text-ink" : "text-white"
            }`}
          >
            <Logo
              id="logo-header"
              title={`${site.name} home`}
              className="block h-6 w-auto"
            />
          </Link>

          <div className="hidden items-center gap-8 text-[15px] md:flex">
            {links.map((link) => (
              <a
                key={link.label}
                href={link.href}
                className={`transition-colors ${
                  scrolled
                    ? "text-ink/70 hover:text-ink"
                    : "text-white/80 hover:text-white"
                }`}
              >
                {link.label}
              </a>
            ))}
          </div>

          <div className="flex items-center gap-2 sm:gap-5">
            <a
              href={`mailto:${site.email}`}
              className={`hidden text-[15px] transition-colors lg:inline ${
                scrolled
                  ? "text-ink/70 hover:text-ink"
                  : "text-white/80 hover:text-white"
              }`}
            >
              Email us
            </a>
            <a
              href={bookingHref}
              target="_blank"
              rel="noopener"
              className="inline-flex items-center rounded-full bg-purple px-5 py-2.5 text-[15px] font-medium text-white transition-colors hover:bg-purple/85"
            >
              Talk to us
            </a>
          </div>
        </nav>
      </header>
    </>
  );
}
