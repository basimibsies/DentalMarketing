import type { ReactNode } from "react";

/**
 * The dark band's card set: the four beats of a posting day, drawn as
 * hand-built panels inside a DarkCard. Example content only; the numbers
 * are product-mock examples, not claims.
 *
 * Every row is two lines (label and amount, then detail and chip) so the
 * panels hold together at 390px without truncating the part that matters.
 */

/** outer shell: padded ring frame around a dot-grid panel */
export function DarkCard({
  title,
  body,
  children,
}: {
  title: string;
  body: string;
  children: ReactNode;
}) {
  return (
    <article className="rounded-3xl bg-white/[0.04] p-1.5 ring-1 ring-white/10 transition-colors hover:ring-blue-400/30">
      <div className="dots-dark h-full overflow-hidden rounded-2xl bg-white/[0.02] p-6 ring-1 ring-white/10 sm:p-8">
        {children}
        <h3 className="mb-2 text-xl font-semibold text-white">{title}</h3>
        <p className="text-sm leading-relaxed text-white/70">{body}</p>
      </div>
    </article>
  );
}

function Panel({ children }: { children: ReactNode }) {
  return (
    <div className="mb-6 rounded-xl bg-navy-deep/80 p-5 ring-1 ring-white/10">{children}</div>
  );
}

function PanelTop({ label }: { label: string }) {
  return (
    <div className="flex items-center justify-between gap-3">
      <span className="flex min-w-0 items-center gap-2">
        <span className="h-2 w-2 shrink-0 rounded-full bg-blue-400" aria-hidden="true" />
        <span className="truncate text-[11px] font-semibold uppercase tracking-widest text-white/70">
          {label}
        </span>
      </span>
      <span className="shrink-0 text-[11px] text-white/40">example</span>
    </div>
  );
}

function PanelFoot({ children }: { children: ReactNode }) {
  return (
    <p className="mt-3 border-t border-white/10 pt-2.5 text-[10px] uppercase tracking-widest text-white/40">
      {children}
    </p>
  );
}

function Check() {
  return (
    <svg
      aria-hidden="true"
      className="h-3 w-3"
      viewBox="0 0 20 20"
      fill="none"
      stroke="currentColor"
      strokeWidth="2.5"
    >
      <path strokeLinecap="round" strokeLinejoin="round" d="M5 10l3.5 3.5L15 7" />
    </svg>
  );
}

type ChipTone = "blue" | "solid" | "amber" | "red" | "dim";

const chipTones: Record<ChipTone, string> = {
  blue: "text-blue-300 ring-1 ring-blue-400/30",
  solid: "bg-blue-400 text-navy",
  amber: "bg-amber-400/10 text-amber-300 ring-1 ring-amber-400/30",
  red: "bg-red-400/10 text-red-300 ring-1 ring-red-400/30",
  dim: "text-white/40 ring-1 ring-white/15",
};

function Chip({ children, tone = "blue" }: { children: ReactNode; tone?: ChipTone }) {
  return (
    <span
      className={`inline-flex shrink-0 items-center gap-1.5 rounded-full px-2.5 py-1 text-[10px] font-semibold uppercase tracking-widest whitespace-nowrap ${chipTones[tone]}`}
    >
      {children}
    </span>
  );
}

/** a row: label and amount on the first line, detail and chip on the second */
function Row({
  label,
  value,
  sub,
  chip,
  tone,
  highlight = false,
}: {
  label: string;
  value: string;
  sub: string;
  chip: ReactNode;
  tone: ChipTone;
  highlight?: boolean;
}) {
  return (
    <li
      className={`rounded-lg px-3 py-2 ring-1 ${
        highlight ? "bg-blue-400/15 ring-blue-400/30" : "bg-white/[0.04] ring-white/10"
      }`}
    >
      <div className="flex items-center justify-between gap-2">
        <span className="truncate text-sm text-white/85">{label}</span>
        <span className="shrink-0 text-sm font-semibold tabular-nums text-white">{value}</span>
      </div>
      <div className="mt-1 flex items-center justify-between gap-2">
        <span className="truncate text-[10px] uppercase tracking-widest text-white/40">{sub}</span>
        <Chip tone={tone}>{chip}</Chip>
      </div>
    </li>
  );
}

/* ------------------------------------------------------------------ */
/* read: the ERA, turned into lines                                   */
/* ------------------------------------------------------------------ */

export function EobReadDark() {
  const lines = [
    { code: "D0120", desc: "Periodic eval", billed: "62", allowed: "48", paid: "48" },
    { code: "D0274", desc: "Bitewings", billed: "72", allowed: "58", paid: "58" },
    { code: "D1110", desc: "Prophy, adult", billed: "118", allowed: "94", paid: "94" },
    { code: "D2740", desc: "Crown, #19", billed: "1,250", allowed: "980", paid: "490" },
  ];
  // the billed column only fits from sm up; the code and description stack below that
  const cols =
    "grid grid-cols-[minmax(0,1fr)_3.25rem_3rem] items-center gap-2 px-3 sm:grid-cols-[minmax(0,1fr)_3rem_3.25rem_3rem]";
  return (
    <Panel>
      <PanelTop label="ERA · Delta Dental" />

      <div className="mt-3 overflow-hidden rounded-lg bg-white/[0.04] ring-1 ring-white/10">
        <div
          className={`${cols} py-1.5 text-[10px] font-semibold uppercase tracking-widest text-white/40`}
        >
          <span>Line</span>
          <span className="hidden text-right sm:block">Billed</span>
          <span className="text-right">Allowed</span>
          <span className="text-right">Paid</span>
        </div>
        {lines.map((line) => (
          <div key={line.code} className={`${cols} border-t border-white/10 py-2 text-xs`}>
            <span className="min-w-0 truncate text-white/80">
              <span className="font-semibold text-white">{line.code}</span>
              <span className="hidden sm:inline"> · {line.desc}</span>
              <span className="block truncate text-[10px] text-white/50 sm:hidden">
                {line.desc}
              </span>
            </span>
            <span className="hidden text-right tabular-nums text-white/45 sm:block">
              {line.billed}
            </span>
            <span className="text-right tabular-nums text-white/70">{line.allowed}</span>
            <span className="text-right font-semibold tabular-nums text-blue-300">{line.paid}</span>
          </div>
        ))}
      </div>

      <p className="mt-3 flex flex-wrap items-center gap-1.5">
        <Chip tone="solid">
          <Check />
          matched · claim 2201
        </Chip>
        <Chip>CO-45 · PR-2</Chip>
      </p>

      <PanelFoot>paper, portal or ERA · read the same way</PanelFoot>
    </Panel>
  );
}

/* ------------------------------------------------------------------ */
/* post: the ledger, line by line                                     */
/* ------------------------------------------------------------------ */

export function EobPostDark() {
  return (
    <Panel>
      <PanelTop label="Ledger · claim 2201" />

      <ul className="mt-3 space-y-1.5">
        <Row
          label="Insurance payment"
          value="$690.00"
          sub="4 lines · Delta Dental"
          chip="posted"
          tone="solid"
        />
        <Row
          label="PPO write-off"
          value="$322.00"
          sub="CO-45 · per the fee schedule"
          chip="taken"
          tone="blue"
        />
        <Row
          label="Patient balance"
          value="$490.00"
          sub="statement queued"
          chip="moved"
          tone="blue"
        />
      </ul>

      <p className="mt-3">
        <Chip tone="solid">
          <Check />
          claim closed · 9:14am
        </Chip>
      </p>

      <PanelFoot>in your software · nothing lumped</PanelFoot>
    </Panel>
  );
}

/* ------------------------------------------------------------------ */
/* stop: the queue, with reasons                                      */
/* ------------------------------------------------------------------ */

export function EobQueueDark() {
  const rows: { who: string; chip: string; tone: ChipTone; why: string }[] = [
    {
      who: "Daniel R. · D2392",
      chip: "denied",
      tone: "red",
      why: "CO-97, bundled with the crown on #19. Appeal with a narrative, or write it off.",
    },
    {
      who: "Ayesha M. · D4341",
      chip: "short-pay",
      tone: "amber",
      why: "Allowed $142, the schedule says $180. Flagged to the office manager.",
    },
    {
      who: "Claim 2187",
      chip: "no match",
      tone: "dim",
      why: "May have been posted by hand on the 12th. Checked before it is posted twice.",
    },
  ];
  return (
    <Panel>
      <PanelTop label="The queue · today" />

      <ul className="mt-3 space-y-1.5">
        {rows.map((row) => (
          <li
            key={row.who}
            className="rounded-lg bg-white/[0.04] px-3 py-2 ring-1 ring-white/10"
          >
            <div className="flex flex-wrap items-center justify-between gap-x-2 gap-y-1">
              <span className="text-sm text-white/85">{row.who}</span>
              <Chip tone={row.tone}>{row.chip}</Chip>
            </div>
            <p className="mt-1 text-xs leading-snug text-white/55">{row.why}</p>
          </li>
        ))}
      </ul>

      <PanelFoot>3 waiting · nothing posted on a guess</PanelFoot>
    </Panel>
  );
}

/* ------------------------------------------------------------------ */
/* tie: the deposit check                                             */
/* ------------------------------------------------------------------ */

export function EobTieDark() {
  return (
    <Panel>
      <PanelTop label="Deposits · today" />

      <div className="mt-3 grid grid-cols-2 gap-2">
        <div className="min-w-0 rounded-lg bg-white/[0.04] px-3 py-2.5 ring-1 ring-white/10">
          <p className="text-[10px] uppercase tracking-widest text-white/40">Deposited</p>
          <p className="mt-1 text-lg font-bold tabular-nums tracking-tight text-white">
            $4,812.40
          </p>
          <p className="truncate text-[10px] text-white/45">EFT · Delta Dental</p>
        </div>
        <div className="min-w-0 rounded-lg bg-blue-400/15 px-3 py-2.5 ring-1 ring-blue-400/30">
          <p className="text-[10px] uppercase tracking-widest text-blue-300">Posted</p>
          <p className="mt-1 text-lg font-bold tabular-nums tracking-tight text-white">
            $4,812.40
          </p>
          <p className="truncate text-[10px] text-white/45">17 claims · ties</p>
        </div>
      </div>

      <ul className="mt-2 space-y-1.5">
        <Row
          label="Cigna · check 10877"
          value="$1,260.00"
          sub="posted · 5 claims"
          chip={
            <>
              <Check />
              ties
            </>
          }
          tone="solid"
        />
        <Row
          label="Guardian · virtual card"
          value="$312.50"
          sub="posted · 2 claims"
          chip={
            <>
              <Check />
              ties
            </>
          }
          tone="solid"
        />
      </ul>

      <PanelFoot>every batch, every day · not at month end</PanelFoot>
    </Panel>
  );
}
