import { Button } from "@/components/Button";
import { Faq } from "@/components/Faq";
import { FormatsScroll } from "@/components/FormatsScroll";
import {
  ChatMock,
  DepositMock,
  FormatCard,
  LedgerMock,
  QueueMock,
  ReportMock,
} from "@/components/Mocks";
import { ReadingText } from "@/components/ReadingText";
import { Reveal } from "@/components/Reveal";
import {
  banner,
  bookingHref,
  formats,
  ops,
  outcomes,
  security,
  statement,
  type CompareBlock,
  type CompareCell,
  type FaqItem,
  type PricingBlock,
  type PricingCard,
} from "@/lib/site";

/* ------------------------------------------------------------------ */
/* small shared pieces                                                 */
/* ------------------------------------------------------------------ */

/** the little rounded tag that opens every section */
function Tag({ children, dark = false }: { children: string; dark?: boolean }) {
  return (
    <span
      className={`inline-flex items-center rounded-lg px-3 py-1 text-sm font-medium ${
        dark ? "bg-white/10 text-white" : "bg-purple/8 text-purple"
      }`}
    >
      {children}
    </span>
  );
}

function CheckCircle({ className = "" }: { className?: string }) {
  return (
    <span
      className={`flex h-6 w-6 shrink-0 items-center justify-center rounded-full bg-white/10 ${className}`}
      aria-hidden="true"
    >
      <svg
        className="h-3 w-3 text-white"
        viewBox="0 0 20 20"
        fill="none"
        stroke="currentColor"
        strokeWidth="2.25"
      >
        <path strokeLinecap="round" strokeLinejoin="round" d="M4 10.5l4 4 8-9" />
      </svg>
    </span>
  );
}

/* ------------------------------------------------------------------ */
/* hero                                                                */
/* ------------------------------------------------------------------ */

export function PageHero({
  headline,
  accent,
  sub,
  strip,
}: {
  headline: string;
  accent: string;
  sub: string;
  strip: { label: string; logos: { src: string; alt: string; h: number }[] };
}) {
  return (
    <section className="hero-surface relative -mt-[4.75rem] overflow-hidden pt-[4.75rem]">
      <div className="hero-grid absolute inset-0" aria-hidden="true" />

      <div className="relative flex min-h-[calc(100svh-7.25rem)] flex-col items-center pt-24 pb-16 text-center sm:pt-32">
        <div className="mx-auto w-full max-w-4xl px-6">
          <h1 className="t-hero text-[#f7f7ff]">
            {headline} {accent}
          </h1>
          <p className="mx-auto mt-6 max-w-xl text-base leading-7 text-[#f7f7ff]/60">
            {sub}
          </p>
          <div className="mt-9 flex flex-wrap items-center justify-center gap-4">
            <Button href={bookingHref} variant="white" size="lg">
              Talk to us
            </Button>
            <Button href="#how-it-works" variant="ghost" size="lg" arrow>
              See how it works
            </Button>
          </div>
        </div>

        {/* The logo marquee sits on the light foot of the gradient. Each of
            the track's two halves holds the set three times, so one half
            stays wider than even a 5K viewport and the -50% loop never shows
            its seam. */}
        <div className="mt-auto w-full pt-28 sm:pt-36">
          <p className="text-[15px] text-ink">{strip.label}</p>
          <div className="mt-8 overflow-hidden [mask-image:linear-gradient(to_right,transparent,black_15%,black_85%,transparent)]">
            <div className="marquee-track flex w-max">
              {[0, 1].map((half) => (
                <ul
                  key={half}
                  aria-hidden={half === 1}
                  className="flex items-center gap-16 pr-16 sm:gap-28 sm:pr-28"
                >
                  {[0, 1, 2].map((rep) =>
                    strip.logos.map((logo) => (
                      <li key={`${rep}-${logo.alt}`} className="shrink-0">
                        {/* eslint-disable-next-line @next/next/no-img-element */}
                        <img
                          src={logo.src}
                          alt={half === 0 && rep === 0 ? logo.alt : ""}
                          style={{ height: logo.h }}
                          className="w-auto brightness-0"
                          loading="lazy"
                        />
                      </li>
                    )),
                  )}
                </ul>
              ))}
            </div>
          </div>
        </div>
      </div>
    </section>
  );
}

/* ------------------------------------------------------------------ */
/* the single centered statement                                       */
/* ------------------------------------------------------------------ */

export function StatementSection() {
  return (
    <section className="px-6 pt-24 pb-16 sm:pt-32 sm:pb-20">
      <Reveal className="mx-auto max-w-4xl text-center">
        <div className="rv">
          <Tag>{statement.tag}</Tag>
        </div>
        <ReadingText
          className="t-statement mx-auto mt-6 max-w-3xl text-ink"
          text={statement.text}
        />
      </Reveal>
    </section>
  );
}

/* ------------------------------------------------------------------ */
/* the formats: floating cards around the brand tile                   */
/* ------------------------------------------------------------------ */

export function FormatsSection() {
  return (
    <section id="formats" className="overflow-x-clip px-6 py-20 sm:py-24 md:py-0">
      {/* on desktop the pinned animation stands alone; the header frames
          the stacked cards on small screens only */}
      <Reveal className="mx-auto max-w-3xl text-center md:hidden">
        <div className="rv">
          <Tag>{formats.tag}</Tag>
        </div>
        <h2
          className="t-h2 rv mx-auto mt-5 max-w-xl text-ink"
          style={{ "--rvd": "80ms" } as React.CSSProperties}
        >
          {formats.headline}
        </h2>
        <p
          className="rv mx-auto mt-5 max-w-2xl text-ink/60"
          style={{ "--rvd": "160ms" } as React.CSSProperties}
        >
          {formats.sub}
        </p>
      </Reveal>

      {/* desktop: the pinned scroll sequence */}
      <div className="hidden md:block">
        <FormatsScroll cards={formats.cards} note={formats.note} />
      </div>

      {/* small screens: the same cards, stacked */}
      <div className="mx-auto mt-12 grid max-w-md gap-6 md:hidden">
        {formats.cards.map((card) => (
          <FormatCard
            key={card.key}
            label={card.label}
            line1={card.line1}
            line2={card.line2}
            icon={card.key}
            className="w-full"
          />
        ))}
      </div>

      <p className="mt-14 text-center text-[15px] text-ink/60 md:hidden">
        {formats.note}
      </p>
    </section>
  );
}

/* ------------------------------------------------------------------ */
/* how it works: intro, lead feature, two-by-two grid                  */
/* ------------------------------------------------------------------ */

function Sparkle() {
  return (
    <svg
      aria-hidden="true"
      className="h-4 w-4"
      viewBox="0 0 20 20"
      fill="currentColor"
    >
      <path d="M10 2l1.7 4.6L16 8.2l-4.3 1.6L10 14.5 8.3 9.8 4 8.2l4.3-1.6L10 2zM16 13l.85 2.3L19 16.2l-2.15.8L16 19.4l-.85-2.4-2.15-.8 2.15-.9L16 13z" />
    </svg>
  );
}

const cellMocks = {
  ledger: <LedgerMock />,
  queue: <QueueMock />,
  report: <ReportMock />,
  deposit: <DepositMock />,
};

export function HowItWorksSection() {
  return (
    <section id="how-it-works" className="px-6 py-20 sm:py-24 md:pt-10">
      <Reveal className="mx-auto max-w-3xl text-center">
        <div className="rv">
          <Tag>{ops.tag}</Tag>
        </div>
        <h2
          className="t-h2 rv mx-auto mt-5 text-ink"
          style={{ "--rvd": "80ms" } as React.CSSProperties}
        >
          {ops.headline}
          <br />
          {ops.accent}
        </h2>
        <p
          className="rv mx-auto mt-5 max-w-2xl text-ink/60"
          style={{ "--rvd": "160ms" } as React.CSSProperties}
        >
          {ops.sub}
        </p>
      </Reveal>

      <div className="mx-auto mt-16 max-w-6xl">
        {/* lead feature: text left, the agent working right */}
        <Reveal>
          <div className="grid items-center gap-10 border-b border-ink/10 pb-16 md:grid-cols-2 md:gap-16">
            <div className="rv">
              <p className="flex items-center gap-2 text-sm font-medium text-purple">
                <Sparkle />
                {ops.feature.eyebrow}
              </p>
              <h3 className="t-h3 mt-4 text-ink">{ops.feature.title}</h3>
              <p className="mt-3 max-w-md leading-7 text-ink/60">
                {ops.feature.body}
              </p>
            </div>
            <div
              className="rv flex justify-center md:justify-end"
              style={{ "--rvd": "120ms" } as React.CSSProperties}
            >
              <ChatMock />
            </div>
          </div>
        </Reveal>

        {/* the two-by-two grid, split by hairlines */}
        <div className="grid md:grid-cols-2">
          {ops.cells.map((cell, i) => (
            <Reveal
              key={cell.eyebrow}
              className={`py-12 md:px-10 ${i % 2 === 0 ? "md:pl-0" : "md:border-l md:border-ink/10 md:pr-0"} ${i < 2 ? "border-b border-ink/10" : ""} ${i >= 2 ? "max-md:border-b max-md:border-ink/10 max-md:last:border-b-0" : ""}`}
            >
              <div className="rv">
                <p className="flex items-center gap-2 text-sm font-medium text-purple">
                  <Sparkle />
                  {cell.eyebrow}
                </p>
                <h3 className="t-h3 mt-4 text-ink">{cell.title}</h3>
                <p className="mt-3 max-w-md leading-7 text-ink/60">{cell.body}</p>
              </div>
              <div
                className="rv mt-8 flex justify-center"
                style={{ "--rvd": "120ms" } as React.CSSProperties}
              >
                {cellMocks[cell.mock]}
              </div>
            </Reveal>
          ))}
        </div>
      </div>
    </section>
  );
}

/* ------------------------------------------------------------------ */
/* outcomes: the dark rounded band                                     */
/* ------------------------------------------------------------------ */

export function OutcomesSection() {
  return (
    <section className="px-3 py-10 sm:px-6">
      <Reveal className="dark-card mx-auto max-w-7xl overflow-hidden rounded-[32px] px-8 py-14 text-white sm:px-14 sm:py-16 lg:px-20">
        <div className="max-w-xl">
          <div className="rv">
            <Tag dark>{outcomes.tag}</Tag>
          </div>
          <h2
            className="t-h2 rv mt-6"
            style={{ "--rvd": "80ms" } as React.CSSProperties}
          >
            {outcomes.headline}
          </h2>
          <p
            className="rv mt-5 leading-7 text-white/60"
            style={{ "--rvd": "160ms" } as React.CSSProperties}
          >
            {outcomes.body}
          </p>
          <div
            className="rv mt-8"
            style={{ "--rvd": "240ms" } as React.CSSProperties}
          >
            <Button href={outcomes.href} variant="ghost" arrow>
              {outcomes.cta}
            </Button>
          </div>
        </div>

        <dl className="mt-14 grid gap-10 sm:grid-cols-3 sm:gap-8">
          {outcomes.stats.map((stat, i) => (
            <div
              key={stat.label}
              className="rv"
              style={{ "--rvd": `${300 + i * 80}ms` } as React.CSSProperties}
            >
              <dd className="t-stat">{stat.big}</dd>
              <dt className="mt-3 max-w-[220px] text-[15px] leading-6 text-white/50">
                {stat.label}
              </dt>
            </div>
          ))}
        </dl>
      </Reveal>
    </section>
  );
}

/* ------------------------------------------------------------------ */
/* compare                                                             */
/* ------------------------------------------------------------------ */

function CompareMark({ cell }: { cell: CompareCell }) {
  if (cell === true) {
    return (
      <svg
        aria-label="Yes"
        role="img"
        className="mx-auto h-5 w-5 text-purple"
        viewBox="0 0 20 20"
        fill="none"
        stroke="currentColor"
        strokeWidth="2"
      >
        <path strokeLinecap="round" strokeLinejoin="round" d="M4 10.5l4 4 8-9" />
      </svg>
    );
  }
  if (cell === false) {
    return (
      <svg
        aria-label="No"
        role="img"
        className="mx-auto h-5 w-5 text-ink/25"
        viewBox="0 0 20 20"
        fill="none"
        stroke="currentColor"
        strokeWidth="2"
      >
        <path strokeLinecap="round" d="M5 5l10 10M15 5L5 15" />
      </svg>
    );
  }
  const tones = {
    red: "bg-rose-50 text-rose-700",
    amber: "bg-amber-50 text-amber-700",
    gray: "bg-ink/5 text-ink/60",
  };
  return (
    <span
      className={`inline-block rounded-full px-2.5 py-1 text-xs font-medium ${tones[cell.tone]}`}
    >
      {cell.label}
    </span>
  );
}

export function CompareSection({ compare }: { compare: CompareBlock }) {
  return (
    <section id="compare" className="px-6 py-20 sm:py-24">
      <Reveal className="mx-auto max-w-3xl text-center">
        <div className="rv">
          <Tag>Compare</Tag>
        </div>
        <h2
          className="t-h2 rv mt-5 text-ink"
          style={{ "--rvd": "80ms" } as React.CSSProperties}
        >
          {compare.headline}
        </h2>
        <p
          className="rv mx-auto mt-5 max-w-2xl text-ink/60"
          style={{ "--rvd": "160ms" } as React.CSSProperties}
        >
          {compare.sub}
        </p>
      </Reveal>

      <Reveal className="mx-auto mt-14 max-w-5xl">
        <div className="rv overflow-x-auto rounded-2xl bg-white shadow-[0_1px_3px_rgba(7,6,40,0.05)] ring-1 ring-ink/5">
          <table className="w-full min-w-[720px] border-collapse text-left">
            <thead>
              <tr className="border-b border-ink/10">
                <th className="px-6 py-5 text-sm font-medium text-ink/40">
                  What you get
                </th>
                <th className="px-4 py-5 text-center text-sm font-semibold text-purple">
                  Dentable
                </th>
                {compare.columns.map((col) => (
                  <th
                    key={col}
                    className="px-4 py-5 text-center text-sm font-medium text-ink/60"
                  >
                    {col}
                  </th>
                ))}
              </tr>
            </thead>
            <tbody>
              {compare.rows.map((row) => (
                <tr key={row.feature} className="border-b border-ink/5 last:border-b-0">
                  <td className="px-6 py-4 text-[15px] text-ink">{row.feature}</td>
                  <td className="bg-purple/4 px-4 py-4 text-center">
                    <CompareMark cell={true} />
                  </td>
                  {row.cells.map((cell, i) => (
                    <td key={i} className="px-4 py-4 text-center">
                      <CompareMark cell={cell} />
                    </td>
                  ))}
                </tr>
              ))}
            </tbody>
          </table>
        </div>
      </Reveal>
    </section>
  );
}

/* ------------------------------------------------------------------ */
/* pricing: one dark card, one light                                   */
/* ------------------------------------------------------------------ */

function PricingCardView({ card, dark }: { card: PricingCard; dark: boolean }) {
  const wrap = dark
    ? "dark-card text-white"
    : "bg-white text-ink ring-1 ring-ink/5 shadow-[0_1px_3px_rgba(7,6,40,0.05)]";
  const soft = dark ? "text-white/60" : "text-ink/60";
  const faint = dark ? "text-white/40" : "text-ink/40";
  const line = dark ? "border-white/10" : "border-ink/10";

  return (
    <div className={`flex flex-col rounded-[28px] p-8 sm:p-10 ${wrap}`}>
      <div>
        <Tag dark={dark}>{card.tag}</Tag>
      </div>
      <p className="t-h2 mt-6">{card.big}</p>
      <p className={`mt-2 text-[15px] ${soft}`}>{card.under}</p>

      <div className={`mt-8 border-t pt-6 ${line}`}>
        <p className={`text-sm ${faint}`}>{card.breakdownLabel}</p>
        <dl className="mt-4 space-y-3">
          {card.breakdown.map((row) => (
            <div key={row.label} className="flex items-center justify-between gap-4 text-[15px]">
              <dt className={soft}>{row.label}</dt>
              <dd className="text-right font-medium">{row.value}</dd>
            </div>
          ))}
        </dl>
      </div>

      <div className={`mt-8 border-t pt-6 ${line}`}>
        <p className={`text-sm ${faint}`}>{card.includedLabel}</p>
        <ul className="mt-4 grid gap-x-6 gap-y-2.5 text-[15px] sm:grid-cols-2">
          {card.included.map((item) => (
            <li key={item} className="flex items-center gap-2.5">
              <svg
                aria-hidden="true"
                className={`h-3.5 w-3.5 shrink-0 ${dark ? "text-white/70" : "text-purple"}`}
                viewBox="0 0 20 20"
                fill="none"
                stroke="currentColor"
                strokeWidth="2.25"
              >
                <path strokeLinecap="round" strokeLinejoin="round" d="M4 10.5l4 4 8-9" />
              </svg>
              <span className={soft}>{item}</span>
            </li>
          ))}
        </ul>
      </div>

      <div className="mt-10 flex flex-col gap-4 pt-2 sm:mt-auto">
        <Button
          href={bookingHref}
          variant={dark ? "white" : "primary"}
          size="lg"
          className="w-full"
        >
          {card.cta}
        </Button>
        <p className={`text-[13px] leading-5 ${faint}`}>{card.note}</p>
      </div>
    </div>
  );
}

export function PricingSection({ pricing }: { pricing: PricingBlock }) {
  return (
    <section id="pricing" className="px-6 py-20 sm:py-24">
      <Reveal className="mx-auto max-w-3xl text-center">
        <div className="rv">
          <Tag>Pricing</Tag>
        </div>
        <h2
          className="t-h2 rv mt-5 text-ink"
          style={{ "--rvd": "80ms" } as React.CSSProperties}
        >
          {pricing.headline}
        </h2>
        <p
          className="rv mx-auto mt-5 max-w-2xl text-ink/60"
          style={{ "--rvd": "160ms" } as React.CSSProperties}
        >
          {pricing.sub}
        </p>
      </Reveal>

      <Reveal className="mx-auto mt-14 grid max-w-5xl items-stretch gap-6 lg:grid-cols-2">
        <div className="rv">
          <PricingCardView card={pricing.dark} dark />
        </div>
        <div className="rv" style={{ "--rvd": "120ms" } as React.CSSProperties}>
          <PricingCardView card={pricing.light} dark={false} />
        </div>
      </Reveal>
    </section>
  );
}

/* ------------------------------------------------------------------ */
/* the honest part: a centered statement, testimonial-sized            */
/* ------------------------------------------------------------------ */

export function HonestSection({
  honest,
}: {
  honest: { eyebrow: string; headline: string; body: string };
}) {
  return (
    <section className="px-6 py-20 sm:py-24">
      <Reveal className="mx-auto max-w-4xl text-center">
        <div className="rv">
          <Tag>{honest.eyebrow}</Tag>
        </div>
        <h2
          className="t-h2 rv mx-auto mt-6 max-w-3xl text-ink"
          style={{ "--rvd": "80ms" } as React.CSSProperties}
        >
          {honest.headline}
        </h2>
        <p
          className="rv mx-auto mt-6 max-w-2xl leading-7 text-ink/60"
          style={{ "--rvd": "160ms" } as React.CSSProperties}
        >
          {honest.body}
        </p>
      </Reveal>
    </section>
  );
}

/* ------------------------------------------------------------------ */
/* security: the dark rounded band with tiles                          */
/* ------------------------------------------------------------------ */

const tileIcons: Record<string, React.ReactNode> = {
  hipaa: (
    <path
      strokeLinecap="round"
      strokeLinejoin="round"
      d="M12 3l7 3v5c0 4.5-3 8.5-7 10-4-1.5-7-5.5-7-10V6l7-3zm-3 9l2 2 4-4.5"
    />
  ),
  baa: (
    <path
      strokeLinecap="round"
      strokeLinejoin="round"
      d="M7 3h7l4 4v13a1 1 0 01-1 1H7a1 1 0 01-1-1V4a1 1 0 011-1zm7 0v4h4M9.5 12h5m-5 3.5h5m-5-7h2"
    />
  ),
  login: (
    <path
      strokeLinecap="round"
      strokeLinejoin="round"
      d="M14 8a4 4 0 11-1.2-2.85M14 8l3.5-3.5M21 1l-2 2m-4.5 8.5L8 18H5v3h3l7.5-7.5"
    />
  ),
  audit: (
    <path
      strokeLinecap="round"
      strokeLinejoin="round"
      d="M5 4h14a1 1 0 011 1v14a1 1 0 01-1 1H5a1 1 0 01-1-1V5a1 1 0 011-1zm4 5h7M9 12.5h7M9 16h4M6.5 9h.01M6.5 12.5h.01M6.5 16h.01"
    />
  ),
};

export function SecuritySection() {
  return (
    <section className="px-3 py-10 sm:px-6">
      <Reveal className="dark-card mx-auto max-w-7xl overflow-hidden rounded-[32px] px-8 py-14 text-white sm:px-14 sm:py-16 lg:px-20">
        <div className="grid items-center gap-12 lg:grid-cols-2 lg:gap-20">
          <div>
            <div className="rv">
              <Tag dark>{security.tag}</Tag>
            </div>
            <h2
              className="t-h2 rv mt-6"
              style={{ "--rvd": "80ms" } as React.CSSProperties}
            >
              {security.headline}
            </h2>
            <ul className="mt-8 space-y-5">
              {security.items.map((item, i) => (
                <li
                  key={item}
                  className="rv flex items-center gap-4 text-[15px] text-white/80"
                  style={{ "--rvd": `${160 + i * 60}ms` } as React.CSSProperties}
                >
                  <CheckCircle />
                  {item}
                </li>
              ))}
            </ul>
            <div
              className="rv mt-9"
              style={{ "--rvd": "380ms" } as React.CSSProperties}
            >
              <Button href={`mailto:${"basim@dentable.ai"}`} variant="ghost" arrow>
                {security.cta}
              </Button>
            </div>
          </div>

          <div className="grid grid-cols-2 gap-4 sm:gap-5">
            {security.tiles.map((tile, i) => (
              <div
                key={tile.key}
                className="rv flex flex-col items-center gap-5 rounded-2xl bg-white/5 px-6 py-9 ring-1 ring-white/10"
                style={{ "--rvd": `${120 + i * 70}ms` } as React.CSSProperties}
              >
                <svg
                  aria-hidden="true"
                  className="h-9 w-9 text-white"
                  viewBox="0 0 24 24"
                  fill="none"
                  stroke="currentColor"
                  strokeWidth="1.5"
                >
                  {tileIcons[tile.key]}
                </svg>
                <p className="text-[15px] text-white/60">{tile.label}</p>
              </div>
            ))}
          </div>
        </div>
      </Reveal>
    </section>
  );
}

/* ------------------------------------------------------------------ */
/* the indigo banner                                                   */
/* ------------------------------------------------------------------ */

export function BannerSection() {
  return (
    <section className="px-3 py-10 sm:px-6">
      <Reveal className="relative mx-auto max-w-7xl overflow-hidden rounded-[28px] bg-purple text-white">
        <div className="banner-grid absolute inset-0" aria-hidden="true" />
        <div className="relative grid items-center gap-10 px-8 py-12 sm:px-12 lg:grid-cols-[1.2fr_1fr] lg:gap-16 lg:px-16">
          <div>
            <h2 className="t-statement rv">{banner.headline}</h2>
            <p
              className="rv mt-4 max-w-lg leading-7 text-white/70"
              style={{ "--rvd": "80ms" } as React.CSSProperties}
            >
              {banner.body}
            </p>
            <div
              className="rv mt-8"
              style={{ "--rvd": "160ms" } as React.CSSProperties}
            >
              <Button href={bookingHref} variant="white" size="lg">
                {banner.cta}
              </Button>
            </div>
          </div>

          <div
            className="rv mx-auto w-full max-w-sm"
            style={{ "--rvd": "200ms" } as React.CSSProperties}
          >
            <div className="rounded-2xl bg-white p-6 text-ink shadow-[0_25px_70px_rgba(7,6,40,0.35)]">
              <p className="text-sm font-medium text-ink/40">{banner.card.title}</p>
              <dl className="mt-4 space-y-4">
                {banner.card.rows.map((row) => (
                  <div key={row.label} className="border-b border-ink/5 pb-3 last:border-b-0 last:pb-0">
                    <dt className="text-[13px] text-ink/40">{row.label}</dt>
                    <dd className="mt-0.5 text-[15px] font-medium text-ink">
                      {row.value}
                    </dd>
                  </div>
                ))}
              </dl>
            </div>
          </div>
        </div>
      </Reveal>
    </section>
  );
}

/* ------------------------------------------------------------------ */
/* faq                                                                 */
/* ------------------------------------------------------------------ */

export function FaqSection({ items }: { items: FaqItem[] }) {
  return (
    <section id="faq" className="px-6 py-20 sm:py-24">
      <div className="mx-auto grid max-w-6xl gap-12 lg:grid-cols-[2fr_3fr] lg:gap-20">
        <Reveal className="lg:sticky lg:top-28 lg:self-start">
          <div className="rv">
            <Tag>FAQ</Tag>
          </div>
          <h2
            className="t-h2 rv mt-5 text-ink"
            style={{ "--rvd": "80ms" } as React.CSSProperties}
          >
            Questions? Answers.
          </h2>
          <p
            className="rv mt-5 max-w-sm text-ink/60"
            style={{ "--rvd": "160ms" } as React.CSSProperties}
          >
            The questions every office manager asks, answered plainly. Anything
            else, ask on the call or{" "}
            <a
              href="mailto:basim@dentable.ai"
              className="text-purple underline-offset-4 hover:underline"
            >
              email us
            </a>
            .
          </p>
        </Reveal>
        <Reveal>
          <div className="rv">
            <Faq items={items} />
          </div>
        </Reveal>
      </div>
    </section>
  );
}

export function FaqJsonLd({ items }: { items: FaqItem[] }) {
  const data = {
    "@context": "https://schema.org",
    "@type": "FAQPage",
    mainEntity: items.map((item) => ({
      "@type": "Question",
      name: item.q,
      acceptedAnswer: { "@type": "Answer", text: item.a },
    })),
  };
  return (
    <script
      type="application/ld+json"
      dangerouslySetInnerHTML={{ __html: JSON.stringify(data) }}
    />
  );
}
