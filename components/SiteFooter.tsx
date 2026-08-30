import { Button } from "@/components/Button";
import { Logo } from "@/components/Logo";
import { Reveal } from "@/components/Reveal";
import { bookingHref, nav, site, type NavLink } from "@/lib/site";

/**
 * The footer opens with the closing CTA on the light page, then the link
 * columns, and signs off with the wordmark as a giant pale watermark.
 */
export function SiteFooter({ links = nav }: { links?: NavLink[] }) {
  return (
    <footer className="overflow-hidden">
      {/* closing CTA */}
      <Reveal className="mx-auto max-w-3xl px-6 pt-24 pb-20 text-center sm:pt-32">
        <h2 className="t-hero rv text-ink">
          Every EOB posted.
          <br />
          No backlog. No percent.
        </h2>
        <p
          className="rv mx-auto mt-6 max-w-xl text-ink/60"
          style={{ "--rvd": "80ms" } as React.CSSProperties}
        >
          Thirty minutes, your practice, and a flat number that stays put.
          If your posting is already clean, we will say so and leave you alone.
        </p>
        <div
          className="rv mt-9"
          style={{ "--rvd": "160ms" } as React.CSSProperties}
        >
          <Button href={bookingHref} size="lg">
            Talk to us
          </Button>
        </div>
      </Reveal>

      {/* link columns */}
      <div className="mx-auto max-w-6xl px-6 pb-10">
        <div className="grid grid-cols-2 gap-10 sm:grid-cols-3 lg:grid-cols-[1.4fr_1fr_1fr_auto]">
          <div className="col-span-2 sm:col-span-1">
            <a href="#top" className="inline-flex items-center text-ink no-underline">
              <Logo id="logo-footer" title={site.name} className="block h-6 w-auto" />
            </a>
            <p className="mt-4 max-w-xs text-sm leading-6 text-ink/60">
              EOB posting for dental practices. Every insurance payment posted
              into your own software the day it arrives, line by line, with a
              queue for anything it cannot vouch for.
            </p>
          </div>

          <div>
            <h3 className="text-sm text-ink/40">Page</h3>
            <ul className="mt-4 space-y-3 text-[15px]">
              {links.map((link) => (
                <li key={link.label}>
                  <a
                    href={link.href}
                    className="text-ink/80 transition-colors hover:text-purple"
                  >
                    {link.label}
                  </a>
                </li>
              ))}
            </ul>
          </div>

          <div>
            <h3 className="text-sm text-ink/40">Talk to us</h3>
            <ul className="mt-4 space-y-3 text-[15px]">
              <li>
                <a
                  href={bookingHref}
                  target="_blank"
                  rel="noopener"
                  className="text-ink/80 transition-colors hover:text-purple"
                >
                  Book thirty minutes
                </a>
              </li>
              <li>
                <a
                  href={`mailto:${site.email}`}
                  className="text-ink/80 transition-colors hover:text-purple"
                >
                  {site.email}
                </a>
              </li>
            </ul>
          </div>

          <div className="flex items-start gap-2">
            <span className="rounded-full bg-ink/5 px-3 py-1 text-xs font-medium text-ink/60">
              HIPAA
            </span>
            <span className="rounded-full bg-ink/5 px-3 py-1 text-xs font-medium text-ink/60">
              BAA
            </span>
          </div>
        </div>

        <div className="mt-14 flex flex-col gap-3 border-t border-ink/10 pt-7 sm:flex-row sm:items-center sm:justify-between">
          <p className="text-[13px] text-ink/40">
            &copy; {new Date().getFullYear()} {site.name}. All rights reserved.
          </p>
          <p className="text-[13px] text-ink/40">{site.promise}</p>
        </div>
      </div>

      {/* the watermark sign-off */}
      <div className="mx-auto max-w-7xl px-6" aria-hidden="true">
        <Logo
          id="logo-watermark"
          title=""
          className="mb-[-4%] h-auto w-full text-purple opacity-15"
        />
      </div>
    </footer>
  );
}
