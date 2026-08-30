/**
 * Light product vignettes for the how-it-works band. All CSS and inline
 * SVG: white cards, hairlines at ink/5, the indigo primary for accents.
 * Numbers are illustrative and consistent within each card.
 */

/* small colored dot, for statuses */
function Dot({ tone }: { tone: "green" | "amber" | "red" | "purple" }) {
  const tones = {
    green: "bg-emerald-500",
    amber: "bg-amber-500",
    red: "bg-rose-500",
    purple: "bg-purple",
  };
  return (
    <span
      className={`h-1.5 w-1.5 shrink-0 rounded-full ${tones[tone]}`}
      aria-hidden="true"
    />
  );
}

function Check({ className = "h-3.5 w-3.5 text-emerald-600" }: { className?: string }) {
  return (
    <svg
      aria-hidden="true"
      className={className}
      viewBox="0 0 20 20"
      fill="none"
      stroke="currentColor"
      strokeWidth="2"
    >
      <path strokeLinecap="round" strokeLinejoin="round" d="M4 10.5l4 4 8-9" />
    </svg>
  );
}

const card =
  "rounded-2xl bg-white shadow-[0_12px_40px_rgba(7,6,40,0.08)] ring-1 ring-ink/5";

/* ------------------------------------------------------------------ */
/* the backlog: an instruction bubble, then the agent working          */
/* ------------------------------------------------------------------ */

export function ChatMock() {
  const steps = [
    { label: "Reading the scan queue", right: "132 EOBs found" },
    { label: "Posting oldest dates first", right: "Nov 4 to Nov 22" },
    { label: "Today's ERAs", right: "46 posted · 3 stopped" },
    { label: "Statements", right: "Clean to send" },
  ];
  return (
    <div className="w-full max-w-lg">
      <div className="flex items-end justify-end gap-3">
        <div className="max-w-sm rounded-2xl rounded-br-md bg-purple px-5 py-4 text-[15px] leading-relaxed text-white shadow-[0_12px_35px_rgba(81,79,238,0.35)]">
          Clear the backlog, oldest dates of service first, then keep every
          day at zero.
        </div>
        <span
          className="flex h-9 w-9 shrink-0 items-center justify-center rounded-full bg-ink/10 text-xs font-semibold text-ink/60"
          aria-hidden="true"
        >
          OM
        </span>
      </div>

      <div className={`mt-5 ${card}`}>
        <p className="border-b border-ink/5 px-5 py-3.5 text-sm text-ink/40">
          Working…
        </p>
        <ul className="px-5 py-2">
          {steps.map((s, i) => (
            <li
              key={s.label}
              className={`flex items-center justify-between gap-4 py-3 text-sm ${
                i > 0 ? "border-t border-ink/5" : ""
              }`}
            >
              <span className="flex items-center gap-2.5 text-ink">
                <Check
                  className={
                    i < 3
                      ? "h-3.5 w-3.5 text-emerald-600"
                      : "h-3.5 w-3.5 text-ink/25"
                  }
                />
                {s.label}
              </span>
              <span className="shrink-0 text-[13px] text-ink/40">{s.right}</span>
            </li>
          ))}
        </ul>
      </div>
    </div>
  );
}

/* ------------------------------------------------------------------ */
/* the write-off: one claim, line by line                              */
/* ------------------------------------------------------------------ */

export function LedgerMock() {
  return (
    <div className={`w-full max-w-sm ${card}`}>
      <div className="flex items-center justify-between border-b border-ink/5 px-5 py-3.5">
        <p className="text-sm font-medium text-ink">Claim 4821</p>
        <p className="text-[13px] text-ink/40">Delta Dental PPO</p>
      </div>
      <div className="px-5 py-3 text-[13px]">
        <div className="grid grid-cols-[1fr_auto_auto] gap-x-5 gap-y-2.5">
          <span className="text-ink/40">Procedure</span>
          <span className="text-right text-ink/40">Paid</span>
          <span className="text-right text-ink/40">Write-off</span>

          <span className="text-ink">D2740 · Crown</span>
          <span className="text-right tabular-nums text-ink">$486.00</span>
          <span className="text-right tabular-nums text-ink">$313.00</span>

          <span className="text-ink">D0220 · X-ray</span>
          <span className="text-right tabular-nums text-ink">$18.00</span>
          <span className="text-right tabular-nums text-ink">$9.00</span>
        </div>
        <div className="mt-3 flex items-center gap-2 border-t border-ink/5 pt-3">
          <Check />
          <span className="text-ink/60">Matches the fee schedule</span>
        </div>
      </div>
    </div>
  );
}

/* ------------------------------------------------------------------ */
/* the queue: what stopped, and why                                    */
/* ------------------------------------------------------------------ */

export function QueueMock() {
  const rows: { tone: "red" | "amber"; text: string; chip: string }[] = [
    { tone: "red", text: "Denied D4341: frequency limit", chip: "Appeal" },
    { tone: "amber", text: "Paid $41 under the schedule", chip: "Reprocess" },
    { tone: "amber", text: "No matching claim found", chip: "Match" },
  ];
  return (
    <div className={`w-full max-w-sm ${card}`}>
      <p className="border-b border-ink/5 px-5 py-3.5 text-sm font-medium text-ink">
        Stopped today · 3
      </p>
      <ul className="px-5 py-2">
        {rows.map((r, i) => (
          <li
            key={r.text}
            className={`flex items-center justify-between gap-3 py-3 text-[13px] ${
              i > 0 ? "border-t border-ink/5" : ""
            }`}
          >
            <span className="flex items-center gap-2.5 text-ink">
              <Dot tone={r.tone} />
              {r.text}
            </span>
            <span className="shrink-0 rounded-full bg-purple/10 px-2.5 py-0.5 text-xs font-medium text-purple">
              {r.chip}
            </span>
          </li>
        ))}
      </ul>
    </div>
  );
}

/* ------------------------------------------------------------------ */
/* the daily page: plain sentences, three numbers                      */
/* ------------------------------------------------------------------ */

export function ReportMock() {
  return (
    <div className={`w-full max-w-sm ${card}`}>
      <p className="border-b border-ink/5 px-5 py-3.5 text-sm font-medium text-ink">
        Tuesday, close of day
      </p>
      <div className="space-y-2.5 px-5 py-4 text-[13px] text-ink/60">
        <p>
          Posted <span className="font-medium text-ink">46 EOBs</span> for{" "}
          <span className="font-medium tabular-nums text-ink">$18,412</span>.
        </p>
        <p>
          Stopped <span className="font-medium text-ink">3</span>, reasons in
          the queue.
        </p>
        <p className="flex items-center gap-2 border-t border-ink/5 pt-3">
          <Check />
          <span>Ties to the day&rsquo;s deposit.</span>
        </p>
      </div>
    </div>
  );
}

/* ------------------------------------------------------------------ */
/* the deposit: two numbers that agree                                 */
/* ------------------------------------------------------------------ */

export function DepositMock() {
  return (
    <div className={`w-full max-w-sm ${card}`}>
      <div className="grid grid-cols-2 divide-x divide-ink/5">
        <div className="px-5 py-4">
          <p className="text-xs text-ink/40">Posted</p>
          <p className="mt-1 text-xl font-medium tabular-nums text-ink">
            $18,412
          </p>
        </div>
        <div className="px-5 py-4">
          <p className="text-xs text-ink/40">EFT deposit</p>
          <p className="mt-1 text-xl font-medium tabular-nums text-ink">
            $18,412
          </p>
        </div>
      </div>
      <p className="flex items-center gap-2 border-t border-ink/5 px-5 py-3 text-[13px] text-ink/60">
        <Check />
        Reconciled, same day
      </p>
    </div>
  );
}

/* ------------------------------------------------------------------ */
/* the floating format cards around the brand tile                     */
/* ------------------------------------------------------------------ */

const formatIcons: Record<string, React.ReactNode> = {
  era: (
    <path
      strokeLinecap="round"
      strokeLinejoin="round"
      d="M11 3L4 12h5l-1 6 7-9h-5l1-6z"
    />
  ),
  paper: (
    <path
      strokeLinecap="round"
      strokeLinejoin="round"
      d="M6 3h6l4 4v11a1.5 1.5 0 01-1.5 1.5h-8.5A1.5 1.5 0 014.5 18V4.5A1.5 1.5 0 016 3zm6 0v4h4M7.5 11h6m-6 3.5h6"
    />
  ),
  portal: (
    <path
      strokeLinecap="round"
      strokeLinejoin="round"
      d="M10 3v9m0 0l-3.5-3.5M10 12l3.5-3.5M4 15.5V16a2 2 0 002 2h8a2 2 0 002-2v-.5"
    />
  ),
  card: (
    <path
      strokeLinecap="round"
      strokeLinejoin="round"
      d="M3.5 6.5A1.5 1.5 0 015 5h10a1.5 1.5 0 011.5 1.5v7A1.5 1.5 0 0115 15H5a1.5 1.5 0 01-1.5-1.5v-7zm0 2.5h13M6 12h3"
    />
  ),
  check: (
    <path
      strokeLinecap="round"
      strokeLinejoin="round"
      d="M3.5 5.5h13a1 1 0 011 1v7a1 1 0 01-1 1h-13a1 1 0 01-1-1v-7a1 1 0 011-1zm2.5 5.5h5m3 0h1.5M6 8.5h2.5"
    />
  ),
};

export function FormatCard({
  label,
  line1,
  line2,
  icon,
  className = "",
  driftDelay = 0,
  drift = true,
  big = false,
}: {
  label: string;
  line1: string;
  line2: string;
  icon: string;
  className?: string;
  driftDelay?: number;
  /** the idle bobbing; off when a scroll animation owns the transform */
  drift?: boolean;
  /** the larger cut used on the pinned animation stage */
  big?: boolean;
}) {
  return (
    <div
      className={`${drift ? "drift" : ""} ${big ? "w-72" : "w-44"} ${className}`}
      style={{ "--driftd": `${driftDelay}ms` } as React.CSSProperties}
    >
      <div
        className={`relative rounded-xl bg-white shadow-[0_14px_40px_rgba(7,6,40,0.10)] ring-1 ring-ink/5 ${big ? "p-6" : "p-4"}`}
      >
        <p className={`font-medium text-ink ${big ? "text-base" : "text-[13px]"}`}>
          {label}
        </p>
        <p className={`mt-1 leading-snug text-ink/50 ${big ? "text-sm" : "text-xs"}`}>
          {line1}
        </p>
        <p className={`leading-snug text-ink/50 ${big ? "text-sm" : "text-xs"}`}>
          {line2}
        </p>
        <span
          className={`absolute flex items-center justify-center rounded-xl bg-white text-purple shadow-[0_8px_25px_rgba(7,6,40,0.14)] ring-1 ring-ink/5 ${big ? "-bottom-4 -left-4 h-11 w-11" : "-bottom-3 -left-3 h-9 w-9"}`}
          aria-hidden="true"
        >
          <svg
            className={big ? "h-5.5 w-5.5" : "h-4.5 w-4.5"}
            viewBox="0 0 20 20"
            fill="none"
            stroke="currentColor"
            strokeWidth="1.5"
          >
            {formatIcons[icon]}
          </svg>
        </span>
      </div>
    </div>
  );
}
