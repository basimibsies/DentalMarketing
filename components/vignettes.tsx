import { Schedule } from "@/components/Schedule";
import { site, type ServiceVignette } from "@/lib/site";

/**
 * Hand-built UI vignettes — one per offer. Swap any of these for a real
 * product screenshot later by replacing the component with an <Image>.
 */

const cardShell =
  "rounded-xl border border-line bg-white shadow-[0_8px_24px_-16px_rgba(16,17,19,0.25)]";

function Stars({ count = 5 }: { count?: number }) {
  return (
    <span aria-hidden="true" className="tracking-[0.1em] text-[#f59e0b]">
      {"★".repeat(count)}
    </span>
  );
}

function MapsVignette() {
  const rivals = [
    { name: "Meadow Dental", rating: "4.6 (98)", distance: "1.2 mi" },
    { name: "City Smiles", rating: "4.5 (201)", distance: "2.1 mi" },
  ];
  return (
    <div className="w-full max-w-[380px]">
      <div className={`flex items-center gap-2.5 rounded-full px-4 py-2.5 ${cardShell}`}>
        <svg width="14" height="14" viewBox="0 0 14 14" aria-hidden="true" className="shrink-0">
          <circle cx="6" cy="6" r="4.6" fill="none" stroke="#6f737c" strokeWidth="1.6" />
          <path d="m9.6 9.6 3 3" stroke="#6f737c" strokeWidth="1.6" strokeLinecap="round" />
        </svg>
        <span className="text-[0.88rem] text-ink-soft">dentist near me</span>
      </div>
      <div className={`mt-3 overflow-hidden ${cardShell}`}>
        <div className="flex items-center justify-between gap-3 border-l-[3px] border-accent bg-accent-soft px-4 py-3">
          <div className="min-w-0">
            <p className="truncate text-[0.9rem] font-semibold text-ink">
              {site.name} Dental Studio
            </p>
            <p className="text-[0.72rem] text-muted">
              <Stars /> 4.9 (312) · 0.4 mi
            </p>
          </div>
          <span className="shrink-0 rounded-full bg-accent px-2.5 py-[3px] text-[0.62rem] font-semibold uppercase tracking-[0.08em] text-white">
            you
          </span>
        </div>
        {rivals.map((r) => (
          <div key={r.name} className="border-t border-hairline px-4 py-3">
            <p className="text-[0.9rem] text-ink-soft">{r.name}</p>
            <p className="text-[0.72rem] text-muted">
              <Stars count={4} /> {r.rating} · {r.distance}
            </p>
          </div>
        ))}
      </div>
    </div>
  );
}

function AdsVignette() {
  const campaigns = [
    { name: "Implants", cost: "$38 / booking" },
    { name: "Emergency", cost: "$22 / booking" },
    { name: "Invisalign", cost: "$51 / booking" },
  ];
  return (
    <div className={`w-full max-w-[380px] overflow-hidden ${cardShell}`}>
      <p className="border-b border-hairline px-4 py-3 text-[0.7rem] font-medium uppercase tracking-[0.12em] text-muted">
        Campaigns — March
      </p>
      {campaigns.map((c) => (
        <div
          key={c.name}
          className="flex items-center justify-between gap-3 border-b border-hairline px-4 py-3"
        >
          <span className="flex items-center gap-2.5 text-[0.9rem] font-medium text-ink">
            <span aria-hidden="true" className="h-2 w-2 rounded-full bg-[#16a34a]" />
            {c.name}
          </span>
          <span className="text-[0.78rem] tabular-nums text-ink-soft">{c.cost}</span>
        </div>
      ))}
      <div className="flex items-center justify-between gap-3 px-4 py-3 opacity-55">
        <span className="flex items-center gap-2.5 text-[0.9rem] text-ink-soft">
          <span aria-hidden="true" className="h-2 w-2 rounded-full bg-line" />
          Whitening
        </span>
        <span className="text-[0.72rem] text-muted">paused — case value &lt; click</span>
      </div>
    </div>
  );
}

function SmsVignette() {
  return (
    <div className="flex w-full max-w-[340px] flex-col gap-3">
      <p className="text-center text-[0.7rem] uppercase tracking-[0.1em] text-muted">
        Missed call · 4:02 pm
      </p>
      <div className="max-w-[85%] self-start rounded-2xl rounded-bl-md bg-ink px-4 py-3 text-[0.9rem] leading-snug text-white shadow-[0_8px_24px_-16px_rgba(16,17,19,0.4)]">
        Hi, it&rsquo;s {site.name} Dental — sorry we missed you! Want us to hold
        tomorrow&rsquo;s 9:00 for you?
        <span className="mt-1 block text-right text-[0.62rem] text-white/50">
          4:06 pm
        </span>
      </div>
      <div className={`max-w-[70%] self-end rounded-2xl rounded-br-md px-4 py-3 text-[0.9rem] text-ink ${cardShell}`}>
        Yes please — 9 works.
      </div>
    </div>
  );
}

function ReviewsVignette() {
  return (
    <div className="flex w-full max-w-[380px] flex-col gap-3">
      <figure className={`px-5 py-4 ${cardShell}`}>
        <Stars />
        <blockquote className="mt-1.5 text-[0.92rem] leading-snug text-ink-soft">
          &ldquo;Booked at lunch, seen at two. They texted directions before
          I&rsquo;d even asked.&rdquo;
        </blockquote>
        <figcaption className="mt-2 text-[0.72rem] text-muted">
          Marisa T. · Google · 2h ago
        </figcaption>
      </figure>
      <p className="flex items-center gap-2 self-center rounded-full border border-line bg-white px-4 py-2 text-[0.68rem] uppercase tracking-[0.08em] text-muted">
        <svg width="12" height="13" viewBox="0 0 12 13" aria-hidden="true" className="shrink-0">
          <path
            d="M6 .8 11 3v3.4c0 3-2.1 5-5 6.3C3.1 11.4 1 9.4 1 6.4V3L6 .8Z"
            fill="none"
            stroke="#6f737c"
            strokeWidth="1.3"
          />
        </svg>
        3★ draft routed to you first — never posted
      </p>
    </div>
  );
}

function ReportVignette() {
  const figures = [
    { value: "23", label: "slots filled" },
    { value: "$61.4k", label: "booked" },
    { value: "$43", label: "per appt" },
  ];
  // 28 slot marks, 23 filled — the month at a glance
  const slots = Array.from({ length: 28 }, (_, i) => i < 23);
  return (
    <div className={`w-full max-w-[380px] px-5 py-4 ${cardShell}`}>
      <p className="text-[0.7rem] font-medium uppercase tracking-[0.12em] text-muted">
        March — one page
      </p>
      <div className="mt-3 grid grid-cols-3 gap-2">
        {figures.map((f) => (
          <div key={f.label}>
            <p className="text-[1.3rem] font-semibold leading-none tabular-nums tracking-[-0.02em] text-ink">
              {f.value}
            </p>
            <p className="mt-1 text-[0.64rem] uppercase tracking-[0.06em] text-muted">
              {f.label}
            </p>
          </div>
        ))}
      </div>
      <div className="mt-4 flex flex-wrap gap-1.5" aria-hidden="true">
        {slots.map((filled, i) => (
          <span
            key={i}
            className={`h-3 w-3 rounded-[4px] ${filled ? "bg-accent" : "border border-line"}`}
          />
        ))}
      </div>
    </div>
  );
}

const nodes: Record<ServiceVignette, React.ReactNode> = {
  maps: <MapsVignette />,
  ads: <AdsVignette />,
  sms: <SmsVignette />,
  recall: <Schedule />,
  reviews: <ReviewsVignette />,
  report: <ReportVignette />,
};

export function Vignette({ kind }: { kind: ServiceVignette }) {
  return (
    <div className="flex min-h-[320px] items-center justify-center rounded-card border border-line bg-surface p-[clamp(20px,3vw,40px)]">
      {nodes[kind]}
    </div>
  );
}
