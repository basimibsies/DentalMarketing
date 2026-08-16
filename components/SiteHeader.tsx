import { Button } from "@/components/Button";
import { bookingHref, site } from "@/lib/site";

export function SiteHeader() {
  return (
    <header className="wrap flex items-center justify-between gap-6 py-[22px]">
      <a
        href="#top"
        className="flex items-center gap-2.5 text-[1.15rem] font-semibold tracking-[-0.02em] text-ink no-underline"
      >
        <svg width="26" height="26" viewBox="0 0 32 32" aria-hidden="true" className="block">
          <rect width="32" height="32" rx="8" fill="#101113" />
          <rect x="7" y="9" width="18" height="4.5" rx="2.25" fill="#fff" opacity=".4" />
          <rect x="7" y="18.5" width="18" height="4.5" rx="2.25" fill="#fff" />
        </svg>
        {site.name}
      </a>

      <nav className="flex items-center gap-7 text-[0.94rem]">
        <a
          href="#agents"
          className="hidden text-ink-soft no-underline transition-colors hover:text-ink min-[720px]:inline"
        >
          Meet the agents
        </a>
        <Button href={bookingHref} className="px-4 py-2.5 text-[0.9rem] [--lip:3px]">
          Talk to us
        </Button>
      </nav>
    </header>
  );
}
