import { Button } from "@/components/Button";
import { bookingHref, site } from "@/lib/site";

export function Close() {
  return (
    <section className="wrap pb-[clamp(56px,8vw,96px)]">
      <div className="flex flex-wrap items-center justify-between gap-8 rounded-card bg-ink px-[clamp(28px,5vw,64px)] py-[clamp(44px,6vw,72px)] text-white">
        <div>
          <p className="text-[0.72rem] uppercase tracking-[0.14em] text-white/50">
            Next step
          </p>
          <h2 className="mt-2.5 max-w-[18ch] text-[clamp(1.8rem,3.6vw,2.5rem)] font-semibold leading-[1.08] tracking-[-0.025em]">
            Hire six agents in one call.
          </h2>
          <p className="mt-3.5 max-w-[42ch] text-[0.98rem] text-white/65">
            Thirty minutes. We look at last month&rsquo;s open chair time, and show you
            which agents pay for themselves first. You keep the ad account, the
            number and the reviews either way.
          </p>
        </div>

        <div className="flex flex-col items-start gap-3">
          <Button href={bookingHref} variant="light" arrow>
            Talk to us
          </Button>
          <a
            href={`mailto:${site.email}`}
            className="text-[0.82rem] text-white/50 no-underline transition-colors hover:text-white"
          >
            {site.email}
          </a>
        </div>
      </div>
    </section>
  );
}
