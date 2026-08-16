import { site } from "@/lib/site";

export function SiteFooter() {
  return (
    <footer className="border-t border-line bg-bg">
      <div className="wrap flex flex-wrap items-end justify-between gap-8 pt-[clamp(36px,5vw,56px)] pb-6">
        <div>
          <p className="flex items-center gap-2.5 text-[1.15rem] font-semibold tracking-[-0.02em] text-ink">
            <svg width="24" height="24" viewBox="0 0 32 32" aria-hidden="true" className="block">
              <rect width="32" height="32" rx="8" fill="#101113" />
              <rect x="7" y="9" width="18" height="4.5" rx="2.25" fill="#fff" opacity=".4" />
              <rect x="7" y="18.5" width="18" height="4.5" rx="2.25" fill="#fff" />
            </svg>
            {site.name}
          </p>
          <p className="mt-2 max-w-[34ch] text-[0.92rem] text-muted">
            Six AI agents filling chairs for private dental practices.
          </p>
        </div>

        <nav className="flex gap-[clamp(28px,5vw,72px)] text-[0.9rem]">
          <div className="flex flex-col gap-2.5">
            <span className="text-[0.68rem] uppercase tracking-[0.14em] text-muted">
              Page
            </span>
            <a href="#agents" className="text-ink-soft no-underline transition-colors hover:text-ink">
              Meet the agents
            </a>
          </div>
          <div className="flex flex-col gap-2.5">
            <span className="text-[0.68rem] uppercase tracking-[0.14em] text-muted">
              Contact
            </span>
            <a
              href={`mailto:${site.email}`}
              className="text-ink-soft no-underline transition-colors hover:text-ink"
            >
              {site.email}
            </a>
          </div>
        </nav>
      </div>

      <div className="wrap flex flex-wrap justify-between gap-3.5 border-t border-hairline py-5 text-[0.74rem] text-muted">
        <span>© {new Date().getFullYear()} {site.name}</span>
        <span>One practice per postcode</span>
      </div>
    </footer>
  );
}
