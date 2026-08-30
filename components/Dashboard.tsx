"use client";

import { useEffect, useRef, useState } from "react";
import { Logo, LogoMark } from "@/components/Logo";

/**
 * The product, faked end to end: a dashboard shell, an EOB upload, a staged
 * "reading" pass, and the parsed result with every number tying out. All
 * client-side; the file itself is never read, only its name is shown.
 */

/* ------------------------------------------------------------------ */
/* demo data: one scanned EOB, three claims, totals that add up      */
/* ------------------------------------------------------------------ */

type Line = {
  code: string;
  name: string;
  billed: number;
  allowed: number;
  paid: number;
  writeOff: number;
  patient: number;
};

type Claim = {
  id: string;
  patient: string;
  plan: string;
  status: "posted" | "stopped";
  note: string;
  reason?: string;
  fix?: string;
  lines: Line[];
};

const CLAIMS: Claim[] = [
  {
    id: "4821",
    patient: "Sarah M.",
    plan: "Delta Dental PPO",
    status: "posted",
    note: "Matches the fee schedule, line by line",
    lines: [
      { code: "D2740", name: "Crown, porcelain", billed: 1285, allowed: 972, paid: 486, writeOff: 313, patient: 486 },
      { code: "D0220", name: "X-ray, periapical", billed: 27, allowed: 18, paid: 18, writeOff: 9, patient: 0 },
    ],
  },
  {
    id: "4805",
    patient: "Maria G.",
    plan: "Delta Dental PPO",
    status: "posted",
    note: "Secondary plan on file · flagged for the secondary claim",
    lines: [
      { code: "D2750", name: "Crown, ceramic", billed: 1542, allowed: 1180, paid: 944, writeOff: 362, patient: 236 },
      { code: "D2950", name: "Core buildup", billed: 385, allowed: 285, paid: 228, writeOff: 100, patient: 57 },
    ],
  },
  {
    id: "4822",
    patient: "James R.",
    plan: "Delta Dental PPO",
    status: "stopped",
    note: "Not posted · waiting in the queue",
    reason:
      "Denied D4341: frequency limit. The plan allows scaling and root planing every 24 months; the last was 14 months ago.",
    fix: "Appeal with the perio chart",
    lines: [
      { code: "D4341", name: "Scaling & root planing", billed: 320, allowed: 0, paid: 0, writeOff: 0, patient: 0 },
    ],
  },
];

const money = (n: number) =>
  n.toLocaleString("en-US", { style: "currency", currency: "USD" });

const PAID_TOTAL = CLAIMS.flatMap((c) => c.lines).reduce((s, l) => s + l.paid, 0);
const PATIENT_TOTAL = CLAIMS.flatMap((c) => c.lines).reduce((s, l) => s + l.patient, 0);

const STEPS = [
  "Reading 4 pages",
  "Matching claims in Dentrix",
  "Checking the fee schedule",
  "Preparing lines to post",
];

/* ------------------------------------------------------------------ */
/* small pieces                                                        */
/* ------------------------------------------------------------------ */

function Check({ className = "h-3.5 w-3.5 text-emerald-600" }: { className?: string }) {
  return (
    <svg aria-hidden="true" className={className} viewBox="0 0 20 20" fill="none" stroke="currentColor" strokeWidth="2">
      <path strokeLinecap="round" strokeLinejoin="round" d="M4 10.5l4 4 8-9" />
    </svg>
  );
}

function Spinner() {
  return (
    <svg aria-hidden="true" className="h-3.5 w-3.5 animate-spin text-purple" viewBox="0 0 20 20" fill="none">
      <circle cx="10" cy="10" r="8" stroke="currentColor" strokeOpacity="0.2" strokeWidth="2.5" />
      <path d="M18 10a8 8 0 00-8-8" stroke="currentColor" strokeWidth="2.5" strokeLinecap="round" />
    </svg>
  );
}

function StatusChip({
  status,
  approved,
}: {
  status: "posted" | "stopped";
  approved: boolean;
}) {
  if (status === "stopped") {
    return (
      <span className="inline-flex items-center rounded-full bg-rose-50 px-2.5 py-1 text-xs font-medium text-rose-700">
        Stopped
      </span>
    );
  }
  // nothing is written to the PMS until the person posts it
  return approved ? (
    <span className="inline-flex items-center gap-1.5 rounded-full bg-emerald-50 px-2.5 py-1 text-xs font-medium text-emerald-700">
      <Check className="h-3 w-3 text-emerald-600" /> Posted
    </span>
  ) : (
    <span className="inline-flex items-center rounded-full bg-purple/10 px-2.5 py-1 text-xs font-medium text-purple">
      Ready to post
    </span>
  );
}

const card = "rounded-2xl bg-white shadow-[0_1px_3px_rgba(7,6,40,0.05)] ring-1 ring-ink/5";

/* ------------------------------------------------------------------ */
/* the shell                                                           */
/* ------------------------------------------------------------------ */

const NAV = [
  { label: "Today", icon: "M4 5h12M4 10h12M4 15h7", active: true },
  { label: "Queue", icon: "M3 5h14l-2 4 2 4H3z", active: false },
  { label: "EOBs", icon: "M5 3h7l4 4v10H5zM12 3v4h4", active: false },
  { label: "Reports", icon: "M4 16V9m6 7V4m6 12v-5", active: false },
];

export function Dashboard() {
  const [phase, setPhase] = useState<"idle" | "working" | "done">("idle");
  const [step, setStep] = useState(0);
  const [fileName, setFileName] = useState("Delta_Dental_EOB_004182.pdf");
  const [approved, setApproved] = useState(false);
  const fileRef = useRef<HTMLInputElement>(null);
  const timers = useRef<ReturnType<typeof setTimeout>[]>([]);

  useEffect(() => () => timers.current.forEach(clearTimeout), []);

  const start = (name?: string) => {
    if (name) setFileName(name);
    setPhase("working");
    setStep(0);
    setApproved(false);
    STEPS.forEach((_, i) => {
      timers.current.push(setTimeout(() => setStep(i + 1), 900 * (i + 1)));
    });
    timers.current.push(
      setTimeout(() => setPhase("done"), 900 * STEPS.length + 500),
    );
  };

  return (
    <div className="flex min-h-screen bg-bg text-ink">
      {/* sidebar */}
      <aside className="sticky top-0 hidden h-screen w-60 shrink-0 flex-col border-r border-ink/5 bg-white px-4 py-6 lg:flex">
        <Logo id="dash-logo" title="Dentable" className="ml-2 block h-5 w-auto" />
        <nav className="mt-8 space-y-1">
          {NAV.map((item) => (
            <a
              key={item.label}
              href="#"
              onClick={(e) => e.preventDefault()}
              className={`flex items-center gap-3 rounded-xl px-3 py-2.5 text-[15px] transition-colors ${
                item.active
                  ? "bg-purple/8 font-medium text-purple"
                  : "text-ink/60 hover:bg-ink/5 hover:text-ink"
              }`}
            >
              <svg aria-hidden="true" className="h-4.5 w-4.5" viewBox="0 0 20 20" fill="none" stroke="currentColor" strokeWidth="1.6">
                <path strokeLinecap="round" strokeLinejoin="round" d={item.icon} />
              </svg>
              {item.label}
              {item.label === "Queue" && (
                <span className="ml-auto rounded-full bg-rose-50 px-2 py-0.5 text-xs font-medium text-rose-700">
                  3
                </span>
              )}
            </a>
          ))}
        </nav>
        <div className="mt-auto flex items-center gap-3 rounded-xl bg-bg px-3 py-3">
          <span className="flex h-8 w-8 items-center justify-center rounded-full bg-purple/10 text-xs font-semibold text-purple">
            LP
          </span>
          <div className="min-w-0 text-sm">
            <p className="truncate font-medium">Lakeside Dental</p>
            <p className="truncate text-xs text-ink/50">Dentrix · via Sikka</p>
          </div>
        </div>
      </aside>

      {/* main */}
      <div className="min-w-0 flex-1">
        {/* top bar */}
        <header className="sticky top-0 z-10 flex h-16 items-center justify-between gap-4 border-b border-ink/5 bg-white/70 px-5 backdrop-blur-xl sm:px-8">
          <div className="flex items-center gap-3">
            <LogoMark className="block h-6 w-auto lg:hidden" />
            <div>
              <p className="text-[15px] font-medium">Today</p>
              <p className="text-xs text-ink/50">Tuesday, November 22</p>
            </div>
          </div>
          <div className="flex items-center gap-3">
            <input
              ref={fileRef}
              type="file"
              accept=".pdf,.tif,.tiff,.png,.jpg,.835"
              className="hidden"
              onChange={(e) => {
                const f = e.target.files?.[0];
                start(f ? f.name : undefined);
                e.target.value = "";
              }}
            />
            <button
              type="button"
              onClick={() => fileRef.current?.click()}
              className="inline-flex items-center gap-2 rounded-full bg-purple px-5 py-2.5 text-[15px] font-medium text-white transition-colors hover:bg-purple/85"
            >
              <svg aria-hidden="true" className="h-4 w-4" viewBox="0 0 20 20" fill="none" stroke="currentColor" strokeWidth="1.8">
                <path strokeLinecap="round" strokeLinejoin="round" d="M10 13V4m0 0L6.5 7.5M10 4l3.5 3.5M4 16h12" />
              </svg>
              Upload EOB
            </button>
          </div>
        </header>

        <main className="mx-auto max-w-5xl px-5 py-8 sm:px-8">
          {/* stat row */}
          <div className="grid grid-cols-2 gap-4 lg:grid-cols-4">
            {[
              { label: "Posted to Dentrix today", value: "$14,656" },
              { label: "EOBs uploaded", value: "5" },
              { label: "Stopped in queue", value: "3" },
              { label: "PMS · Dentrix", value: "Live", tick: true },
            ].map((s) => (
              <div key={s.label} className={`${card} px-5 py-4`}>
                <p className="text-xs text-ink/50">{s.label}</p>
                <p className="mt-1 flex items-center gap-2 font-display text-2xl font-medium">
                  {s.value}
                  {s.tick && <Check className="h-4 w-4 text-emerald-600" />}
                </p>
              </div>
            ))}
          </div>

          {/* upload / working / result */}
          <div className="mt-6">
            {phase === "idle" && (
              <button
                type="button"
                onClick={() => fileRef.current?.click()}
                onDragOver={(e) => e.preventDefault()}
                onDrop={(e) => {
                  e.preventDefault();
                  const f = e.dataTransfer.files?.[0];
                  start(f ? f.name : undefined);
                }}
                className="flex w-full cursor-pointer flex-col items-center justify-center gap-3 rounded-2xl border-2 border-dashed border-ink/15 bg-white/60 px-6 py-14 text-center transition-colors hover:border-purple/50 hover:bg-purple/4"
              >
                <span className="flex h-12 w-12 items-center justify-center rounded-2xl bg-purple/10 text-purple">
                  <svg aria-hidden="true" className="h-5 w-5" viewBox="0 0 20 20" fill="none" stroke="currentColor" strokeWidth="1.8">
                    <path strokeLinecap="round" strokeLinejoin="round" d="M10 13V4m0 0L6.5 7.5M10 4l3.5 3.5M4 16h12" />
                  </svg>
                </span>
                <span className="text-[15px] font-medium">
                  Drop a scanned EOB or portal PDF here
                </span>
                <span className="text-sm text-ink/50">
                  Scan at the desk, upload here, review the lines, and post
                  to your PMS in one click
                </span>
              </button>
            )}

            {phase === "working" && (
              <div className={`${card} px-6 py-6`}>
                <div className="flex items-center justify-between gap-4 border-b border-ink/5 pb-4">
                  <div className="flex items-center gap-3">
                    <span className="flex h-9 w-9 items-center justify-center rounded-xl bg-purple/10 text-purple">
                      <svg aria-hidden="true" className="h-4 w-4" viewBox="0 0 20 20" fill="none" stroke="currentColor" strokeWidth="1.6">
                        <path strokeLinecap="round" strokeLinejoin="round" d="M5 3h7l4 4v10H5zM12 3v4h4" />
                      </svg>
                    </span>
                    <div>
                      <p className="text-[15px] font-medium">{fileName}</p>
                      <p className="text-xs text-ink/50">Reading…</p>
                    </div>
                  </div>
                  <Spinner />
                </div>
                <ul className="pt-2">
                  {STEPS.map((label, i) => (
                    <li
                      key={label}
                      className={`flex items-center gap-2.5 py-2.5 text-sm ${i > 0 ? "border-t border-ink/5" : ""} ${
                        i > step ? "text-ink/30" : "text-ink"
                      }`}
                    >
                      {i < step ? <Check /> : i === step ? <Spinner /> : <span className="h-3.5 w-3.5 rounded-full border border-ink/15" />}
                      {label}
                    </li>
                  ))}
                </ul>
              </div>
            )}

            {phase === "done" && (
              <div className="space-y-4">
                {/* payment header */}
                <div className={`${card} flex flex-wrap items-center justify-between gap-4 px-6 py-5`}>
                  <div>
                    <p className="text-xs text-ink/50">
                      {fileName} · Delta Dental of California
                    </p>
                    <p className="mt-1 font-display text-3xl font-medium">
                      {money(PAID_TOTAL)}
                    </p>
                    <p className="mt-1 text-sm text-ink/60">
                      Check 004182 · Nov 22 · 3 claims
                    </p>
                  </div>
                  <div className="flex flex-col items-end gap-2">
                    <span className="inline-flex items-center gap-1.5 rounded-full bg-emerald-50 px-3 py-1 text-sm font-medium text-emerald-700">
                      <Check className="h-3.5 w-3.5 text-emerald-600" />
                      Every line read
                    </span>
                    <p className="text-xs text-ink/50">
                      2 clean · 1 stopped · patient share{" "}
                      {money(PATIENT_TOTAL)}
                    </p>
                  </div>
                </div>

                {/* claims */}
                {CLAIMS.map((claim) => (
                  <div key={claim.id} className={card}>
                    <div className="flex flex-wrap items-center justify-between gap-3 border-b border-ink/5 px-6 py-4">
                      <div className="flex items-center gap-3">
                        <p className="text-[15px] font-medium">
                          Claim {claim.id} · {claim.patient}
                        </p>
                        <p className="text-sm text-ink/40">{claim.plan}</p>
                      </div>
                      <StatusChip status={claim.status} approved={approved} />
                    </div>

                    <div className="overflow-x-auto px-6 py-4">
                      <table className="w-full min-w-[560px] text-sm">
                        <thead>
                          <tr className="text-left text-xs text-ink/40">
                            <th className="pb-2 font-normal">Procedure</th>
                            <th className="pb-2 text-right font-normal">Billed</th>
                            <th className="pb-2 text-right font-normal">Allowed</th>
                            <th className="pb-2 text-right font-normal">Paid</th>
                            <th className="pb-2 text-right font-normal">Write-off</th>
                            <th className="pb-2 text-right font-normal">Patient</th>
                          </tr>
                        </thead>
                        <tbody>
                          {claim.lines.map((line) => (
                            <tr key={line.code} className="border-t border-ink/5">
                              <td className="py-2.5">
                                <span className="font-medium">{line.code}</span>
                                <span className="text-ink/50"> · {line.name}</span>
                              </td>
                              <td className="py-2.5 text-right tabular-nums">{money(line.billed)}</td>
                              <td className="py-2.5 text-right tabular-nums">{claim.status === "stopped" ? "—" : money(line.allowed)}</td>
                              <td className="py-2.5 text-right tabular-nums">{money(line.paid)}</td>
                              <td className="py-2.5 text-right tabular-nums">{claim.status === "stopped" ? "—" : money(line.writeOff)}</td>
                              <td className="py-2.5 text-right tabular-nums">{claim.status === "stopped" ? "—" : money(line.patient)}</td>
                            </tr>
                          ))}
                        </tbody>
                      </table>
                    </div>

                    <div className="flex flex-wrap items-center justify-between gap-3 border-t border-ink/5 px-6 py-3.5">
                      <p className="flex items-center gap-2 text-sm text-ink/60">
                        {claim.status === "posted" ? (
                          <Check />
                        ) : (
                          <span className="h-1.5 w-1.5 rounded-full bg-rose-500" />
                        )}
                        {claim.note}
                      </p>
                      {claim.fix && (
                        <span className="rounded-full bg-purple/10 px-3 py-1 text-xs font-medium text-purple">
                          {claim.fix}
                        </span>
                      )}
                    </div>

                    {claim.reason && (
                      <p className="border-t border-ink/5 bg-bg/60 px-6 py-3.5 text-sm leading-6 text-ink/60">
                        {claim.reason}
                      </p>
                    )}
                  </div>
                ))}

                {/* actions */}
                <div className={`${card} flex flex-wrap items-center justify-between gap-4 px-6 py-4`}>
                  <p className="text-sm text-ink/60">
                    {approved
                      ? "Posted to the Dentrix ledger through your PMS connection. The stopped claim is waiting in the queue."
                      : "Two claims are clean. Post them to Dentrix; the stopped claim stays here in the queue."}
                  </p>
                  <div className="flex items-center gap-3">
                    <button
                      type="button"
                      onClick={() => {
                        setPhase("idle");
                        setApproved(false);
                      }}
                      className="rounded-full px-4 py-2 text-sm text-ink/60 transition-colors hover:text-ink"
                    >
                      Upload another
                    </button>
                    <button
                      type="button"
                      onClick={() => setApproved(true)}
                      disabled={approved}
                      className={`inline-flex items-center gap-2 rounded-full px-5 py-2.5 text-[15px] font-medium transition-colors ${
                        approved
                          ? "bg-emerald-50 text-emerald-700"
                          : "bg-purple text-white hover:bg-purple/85"
                      }`}
                    >
                      {approved ? (
                        <>
                          <Check className="h-4 w-4 text-emerald-600" /> Posted
                        </>
                      ) : (
                        "Post to Dentrix"
                      )}
                    </button>
                  </div>
                </div>
              </div>
            )}
          </div>

          {/* recent EOBs */}
          <div className={`mt-6 ${card}`}>
            <p className="border-b border-ink/5 px-6 py-4 text-[15px] font-medium">
              Posted earlier today
            </p>
            <div className="overflow-x-auto">
              <table className="w-full min-w-[640px] text-sm">
                <tbody>
                  {[
                    { src: "Scan", payer: "MetLife", amt: "$4,212.40", claims: 11 },
                    { src: "Scan", payer: "Cigna Dental", amt: "$1,908.00", claims: 5 },
                    { src: "Portal", payer: "Guardian", amt: "$2,414.60", claims: 7 },
                    { src: "Scan", payer: "United Concordia", amt: "$6,120.75", claims: 14 },
                  ].map((row) => (
                    <tr key={row.payer} className="border-t border-ink/5 first:border-t-0">
                      <td className="py-3 pl-6">
                        <span className="rounded-full bg-ink/5 px-2.5 py-1 text-xs font-medium text-ink/60">
                          {row.src}
                        </span>
                      </td>
                      <td className="py-3 font-medium">{row.payer}</td>
                      <td className="py-3 text-right tabular-nums">{row.amt}</td>
                      <td className="py-3 text-right text-ink/50">{row.claims} claims</td>
                      <td className="py-3 pr-6 text-right">
                        <span className="inline-flex items-center gap-1.5 text-xs text-emerald-700">
                          <Check className="h-3 w-3 text-emerald-600" /> Posted
                        </span>
                      </td>
                    </tr>
                  ))}
                </tbody>
              </table>
            </div>
          </div>
        </main>
      </div>
    </div>
  );
}
