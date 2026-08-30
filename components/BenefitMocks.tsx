import type { CSSProperties, ReactNode } from "react";
import type { BenefitMockup } from "@/lib/site";

/**
 * The light "device frame" mockups facing each benefit section. Each sits
 * inside a Reveal wrapper on the page, so `.rv` children play a staggered
 * entrance when the frame scrolls into view; `--rvd` is the delay.
 * Example content only; the numbers are product-mock examples, not claims.
 */

const delay = (ms: number) => ({ "--rvd": `${ms}ms` }) as CSSProperties;

export function DeviceFrame({ children }: { children: ReactNode }) {
  return (
    <div className="rounded-3xl bg-white p-3 shadow-xl ring-1 ring-line">
      <div className="dots-light relative overflow-hidden rounded-2xl bg-surface/60 p-6 ring-1 ring-hairline sm:p-8">
        {children}
      </div>
    </div>
  );
}

function GreenCheck({ className = "h-4 w-4" }: { className?: string }) {
  return (
    <svg aria-hidden="true" className={`shrink-0 ${className}`} viewBox="0 0 20 20" fill="none">
      <rect width="20" height="20" rx="10" fill="#0ABF8B" />
      <path
        d="M14.4446 6.66699L8.33344 12.7781L5.55566 10.0003"
        stroke="white"
        strokeWidth="1.66667"
        strokeLinecap="round"
        strokeLinejoin="round"
      />
    </svg>
  );
}

function PanelHeader({
  label,
  chip,
}: {
  label: string;
  chip?: { text: string; live?: boolean };
}) {
  return (
    <div className="mb-4 flex items-center justify-between gap-3">
      <span className="text-[11px] font-semibold uppercase tracking-widest text-muted">
        {label}
      </span>
      {chip && (
        <span className="inline-flex shrink-0 items-center gap-1.5 rounded-full bg-blue-100 px-2 py-0.5 text-[10px] font-semibold uppercase tracking-widest whitespace-nowrap text-blue-700">
          {chip.live && (
            <span aria-hidden="true" className="h-1.5 w-1.5 rounded-full bg-[#0ABF8B]" />
          )}
          {chip.text}
        </span>
      )}
    </div>
  );
}

type TagTone = "amber" | "red" | "gray";

const tagTones: Record<TagTone, string> = {
  amber: "bg-amber-50 text-amber-700 ring-1 ring-amber-100",
  red: "bg-red-50 text-red-600 ring-1 ring-red-100",
  gray: "text-muted ring-1 ring-line",
};

function Tag({ children, tone }: { children: ReactNode; tone: TagTone }) {
  return (
    <span
      className={`inline-flex shrink-0 items-center rounded-full px-2 py-0.5 text-[10px] font-semibold uppercase tracking-widest whitespace-nowrap ${tagTones[tone]}`}
    >
      {children}
    </span>
  );
}

/** the backlog, cleared and then held at zero */
function BacklogMock() {
  const days = [
    { day: "Mon", count: 14, at: "4:52pm" },
    { day: "Tue", count: 9, at: "5:10pm" },
    { day: "Wed", count: 21, at: "5:31pm" },
    { day: "Thu", count: 11, at: "4:40pm" },
  ];
  return (
    <div className="rounded-2xl bg-white p-5 shadow-sm ring-1 ring-line sm:p-6">
      <PanelHeader label="Posting backlog" chip={{ text: "current", live: true }} />

      <div className="flex items-baseline gap-2">
        <span className="text-4xl font-extrabold leading-none tracking-tight text-navy sm:text-5xl">
          0
        </span>
        <span className="text-sm font-semibold text-blue-600">days behind</span>
      </div>
      <p className="mt-1 flex items-center gap-2 text-xs text-muted">
        <span aria-hidden="true" className="h-1.5 w-1.5 shrink-0 rounded-full bg-[#0ABF8B]" />
        23 days behind when we started
      </p>

      <ul className="mt-5 space-y-2">
        {days.map((d, i) => (
          <li
            key={d.day}
            className="rv flex items-center justify-between gap-3 border-t border-hairline pt-2"
            style={delay(i * 120 + 350)}
          >
            <span className="flex items-center gap-3 whitespace-nowrap">
              <span className="w-8 text-[10px] font-semibold uppercase tracking-wider text-muted">
                {d.day}
              </span>
              <span className="text-sm text-ink-soft">{d.count} EOBs</span>
            </span>
            <span className="flex items-center gap-1.5 whitespace-nowrap text-xs text-muted">
              <GreenCheck className="h-3.5 w-3.5" />
              by {d.at}
            </span>
          </li>
        ))}
      </ul>

      <p className="rv mt-4 border-t border-hairline pt-3 text-xs text-muted" style={delay(900)}>
        Oldest dates of service went first, so statements went out right.
      </p>
    </div>
  );
}

/** one claim, checked line by line against the fee schedule */
function LinesMock() {
  const lines = [
    { code: "D0120", desc: "Periodic eval", paid: "$48", off: "$14" },
    { code: "D1110", desc: "Prophy, adult", paid: "$94", off: "$24" },
    { code: "D2740", desc: "Crown, #19", paid: "$490", off: "$270", note: "patient $490" },
    { code: "D4341", desc: "SRP, one quad", paid: "$142", off: "$20", short: "$38 short" },
  ];
  return (
    <div className="rounded-2xl bg-white p-5 shadow-sm ring-1 ring-line sm:p-6">
      <PanelHeader label="Line by line" chip={{ text: "checked" }} />
      <ul className="space-y-2.5">
        {lines.map((line, i) => (
          <li
            key={line.code}
            className="rv rounded-lg bg-surface px-3 py-2 ring-1 ring-hairline"
            style={delay(i * 130 + 250)}
          >
            <div className="flex flex-wrap items-center justify-between gap-x-2 gap-y-1">
              <p className="text-sm text-ink">
                <span className="font-semibold">{line.code}</span>
                <span className="text-ink-soft"> · {line.desc}</span>
              </p>
              {line.short ? <Tag tone="amber">{line.short}</Tag> : <GreenCheck />}
            </div>
            <p className="mt-1 flex flex-wrap gap-x-3 text-[11px] text-muted">
              <span>
                paid <span className="font-semibold text-ink-soft">{line.paid}</span>
              </span>
              <span>
                write-off <span className="font-semibold text-ink-soft">{line.off}</span>
              </span>
              {line.note && <span>{line.note}</span>}
            </p>
          </li>
        ))}
      </ul>
      <p className="rv mt-4 text-xs text-muted" style={delay(850)}>
        Write-off taken where the plan requires it. The short-pay is flagged, not swallowed.
      </p>
    </div>
  );
}

/** the queue: what stopped today, and why */
function QueueMock() {
  const rows: { who: string; tag: string; tone: TagTone; why: string }[] = [
    {
      who: "Daniel R. · D2392",
      tag: "denied",
      tone: "red",
      why: "CO-97, bundled with the crown on #19. Appeal with a narrative, or write it off.",
    },
    {
      who: "Ayesha M. · D4341",
      tag: "short-pay",
      tone: "amber",
      why: "Paid $38 under the schedule. Flagged to the office manager with the plan's number.",
    },
    {
      who: "Claim 2187",
      tag: "no match",
      tone: "gray",
      why: "May have been posted by hand on the 12th. Checked before it is posted twice.",
    },
  ];
  return (
    <div className="rounded-2xl bg-white p-5 shadow-sm ring-1 ring-line sm:p-6">
      <PanelHeader label="The queue" chip={{ text: "3 waiting" }} />
      <ul className="space-y-2.5">
        {rows.map((row, i) => (
          <li
            key={row.who}
            className="rv rounded-lg bg-surface px-3 py-2.5 ring-1 ring-hairline"
            style={delay(i * 140 + 250)}
          >
            <div className="flex flex-wrap items-center justify-between gap-x-2 gap-y-1">
              <span className="text-sm font-medium text-ink">{row.who}</span>
              <Tag tone={row.tone}>{row.tag}</Tag>
            </div>
            <p className="mt-1.5 text-xs leading-snug text-muted">{row.why}</p>
          </li>
        ))}
      </ul>
      <p className="rv mt-4 text-xs text-muted" style={delay(750)}>
        Reason written out, next step suggested. Ten minutes, not a Friday.
      </p>
    </div>
  );
}

/** the one-pager at the end of the day */
function ReportMock() {
  const rows = [
    { label: "EOBs posted", value: "17" },
    { label: "Stopped, with the reason", value: "3" },
    { label: "Short-pays found this week", value: "$214" },
    { label: "Backlog", value: "0 days" },
  ];
  return (
    <div className="rounded-2xl bg-white p-5 shadow-sm ring-1 ring-line sm:p-6">
      <PanelHeader label="Today, one page" chip={{ text: "daily" }} />

      <div className="flex flex-wrap items-baseline gap-x-2">
        <span className="text-4xl font-extrabold leading-none tracking-tight text-navy sm:text-5xl">
          $4,812.40
        </span>
        <span className="text-sm font-semibold text-blue-600">posted</span>
      </div>
      <p className="mt-1 flex items-center gap-2 text-xs text-muted">
        <span aria-hidden="true" className="h-1.5 w-1.5 shrink-0 rounded-full bg-[#0ABF8B]" />
        ties to this morning&apos;s Delta Dental EFT
      </p>

      <ul className="mt-5 space-y-2">
        {rows.map((row, i) => (
          <li
            key={row.label}
            className="rv flex items-center justify-between gap-3 border-t border-hairline pt-2"
            style={delay(i * 140 + 350)}
          >
            <span className="text-sm text-ink-soft">{row.label}</span>
            <span className="shrink-0 text-sm font-bold tabular-nums tracking-tight text-blue-700">
              {row.value}
            </span>
          </li>
        ))}
      </ul>

      <p className="rv mt-4 border-t border-hairline pt-3 text-xs text-muted" style={delay(950)}>
        Plain sentences. Numbers that show up on your own P&amp;L.
      </p>
    </div>
  );
}

const mocks: Record<BenefitMockup, () => ReactNode> = {
  backlog: BacklogMock,
  lines: LinesMock,
  queue: QueueMock,
  report: ReportMock,
};

export function BenefitMock({ kind }: { kind: BenefitMockup }) {
  const Mock = mocks[kind];
  return <Mock />;
}
