import { Button } from "@/components/Button";
import { VideoFrame } from "@/components/VideoFrame";
import { bookingHref, site } from "@/lib/site";

export function Hero() {
  return (
    <section className="pt-[clamp(48px,7vw,96px)] pb-[clamp(56px,8vw,96px)]">
      <div className="wrap text-center">
        <p className="mb-5 inline-flex items-center gap-2 rounded-full border border-line bg-white px-4 py-2 text-[0.7rem] font-medium uppercase tracking-[0.12em] text-muted">
          <span aria-hidden="true" className="h-1.5 w-1.5 rounded-full bg-[#16a34a]" />
          Six AI agents · on duty 24/7
        </p>

        <h1 className="mx-auto max-w-[17ch] text-[clamp(2.6rem,6.2vw,4.5rem)] font-semibold leading-[1.04] tracking-[-0.03em] text-ink text-balance">
          Less time on marketing.{" "}
          <span className="text-accent">More money from it.</span>
        </h1>

        <p className="mx-auto mt-6 max-w-[54ch] text-[1.08rem] text-ink-soft">
          {site.name} puts six AI agents to work on your practice — search, ads,
          phones, recall, reviews, reporting. They replace the agency retainer
          and the hours you spend on it, and report back in{" "}
          <strong className="font-semibold text-ink">chairs filled</strong>, not
          impressions.
        </p>

        <div className="mt-8 flex flex-wrap justify-center gap-3">
          <Button href={bookingHref} arrow>
            Talk to us
          </Button>
          <Button href="#agents" variant="ghost">
            Meet the agents
          </Button>
        </div>

        <p className="mt-7 text-[0.74rem] uppercase tracking-[0.14em] text-muted">
          {site.promise}
        </p>

        <div className="mx-auto mt-[clamp(48px,6vw,72px)] max-w-[820px] text-left">
          <VideoFrame />
        </div>
      </div>
    </section>
  );
}
