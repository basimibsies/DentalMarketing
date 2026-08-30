/**
 * Everything you'd swap when this becomes your brand.
 */
export const site = {
  name: "Dentable",
  email: "basim@dentable.ai",
  tagline: "EOB posting · dental practices",
  promise: "Posted the day it arrives · Cancel any month",
};

/** Every CTA on the site books through this link. */
export const bookingHref = "https://cal.com/basim-ibsies-o4m3pi/30min";

/** The slim dark bar above the nav. Keep it one breath long. */
export const announcement = {
  lead: "Posted the day it arrives.",
  rest: "A flat monthly price, not a percent of collections. Cancel any month.",
  cta: "Talk to us",
};

/* ------------------------------------------------------------------ */
/* navigation                                                         */
/* ------------------------------------------------------------------ */

/**
 * Header and footer links. All same-page anchors; the icons are drawn in
 * the header component, keyed by name, so this file stays markup-free.
 */
export type NavIconName = "grid" | "compare" | "pricing" | "faq";

export type NavLink = { label: string; href: string; icon: NavIconName };

export const nav: NavLink[] = [
  { label: "How it works", href: "#how-it-works", icon: "grid" },
  { label: "Compare", href: "#compare", icon: "compare" },
  { label: "Pricing", href: "#pricing", icon: "pricing" },
  { label: "FAQ", href: "#faq", icon: "faq" },
];

/* ------------------------------------------------------------------ */
/* shared shapes                                                      */
/* ------------------------------------------------------------------ */

export type CompareTone = "red" | "amber" | "gray";
export type CompareCell = boolean | { label: string; tone: CompareTone };

export type CompareBlock = {
  headline: string;
  sub: string;
  columns: string[];
  rows: { feature: string; cells: CompareCell[] }[];
};

export type PricingCard = {
  tag: string;
  big: string;
  under: string;
  breakdownLabel: string;
  breakdown: { label: string; value: string }[];
  includedLabel: string;
  included: string[];
  cta: string;
  note: string;
};

export type PricingBlock = {
  headline: string;
  sub: string;
  dark: PricingCard;
  light: PricingCard;
};

export type FaqItem = { q: string; a: string };

export type HonestBlock = { eyebrow: string; headline: string; body: string };

export type TrioItem = { icon: "tag" | "unlock" | "keys"; title: string; body: string };

/** the light device-frame mockup facing each benefit band */
export type BenefitMockup = "backlog" | "lines" | "queue" | "report";

export type Benefit = {
  id: string;
  eyebrow: string;
  titleA: string;
  titleB: string;
  lead: string;
  items: string[];
  cta: string;
  /** where the CTA goes; the booking link when omitted */
  href?: string;
  mockup: BenefitMockup;
};

/** The three promises under the dark band. */
const TRIO: TrioItem[] = [
  {
    icon: "tag",
    title: "A flat price, not a percent",
    body: "Billing companies take a slice of collections, so a good month costs you more. This is one number, agreed on a call, and the same every month however many EOBs land.",
  },
  {
    icon: "unlock",
    title: "Cancel any month",
    body: "No annual contract and no notice period. You stay because the posting is current and the queue is short, not because a document says so.",
  },
  {
    icon: "keys",
    title: "Inside your own software",
    body: "The agent posts into the practice management system you already run, under a login you issue and can revoke. Nothing is copied out and nothing is trained on.",
  },
];

/* ------------------------------------------------------------------ */
/* blocks for the current layout                                      */
/* ------------------------------------------------------------------ */

/** the logo marquee at the foot of the hero. Heights are tuned per logo so
 *  the wordmarks share a visual cap height despite wildly different art. */
export const pms = {
  label: "Works inside the practice software you already run",
  logos: [
    { src: "/logos/dentrix.png", alt: "Dentrix", h: 22 },
    { src: "/logos/eaglesoft.png", alt: "Eaglesoft", h: 40 },
    { src: "/logos/opendental.png", alt: "Open Dental", h: 26 },
    { src: "/logos/curve.png", alt: "Curve Dental", h: 44 },
    { src: "/logos/fuse.png", alt: "Fuse", h: 34 },
    { src: "/logos/dentrix-ascend.png", alt: "Dentrix Ascend", h: 20 },
  ],
};

/** the single centered statement under the hero */
export const statement = {
  tag: "Why Dentable",
  text: "A practice three weeks behind on posting is sending three weeks of wrong statements. Dentable clears the backlog, then posts every EOB the day it arrives.",
};

/** the floating-cards section: the formats it reads */
export const formats = {
  tag: "What it reads",
  headline: "Every format the payers send, read the same way.",
  sub: "Every payer lays it out differently, and half of them still send paper. The agent reads all of it the same way, and ties every line back to the check or EFT it came in on.",
  note: "Works inside Dentrix, Eaglesoft, Open Dental and the cloud systems.",
  cards: [
    { key: "era", label: "ERAs", line1: "835 from the clearinghouse", line2: "46 claims · $18,412" },
    { key: "paper", label: "Paper EOBs", line1: "Scanned at the desk", line2: "Check no. 004182" },
    { key: "portal", label: "Portal PDFs", line1: "Pulled from the payer portal", line2: "12 pages · 9 claims" },
    { key: "card", label: "Virtual cards", line1: "One-time card payment", line2: "$1,240.00" },
    { key: "check", label: "Bulk checks", line1: "One check, many claims", line2: "31 claims tied" },
  ],
};

/** the how-it-works band: one lead feature, then the two-by-two grid */
export const ops = {
  tag: "How it works",
  headline: "It posts the clean ones.",
  accent: "It stops on the rest.",
  sub: "Most EOBs are straightforward: those get posted line by line and closed. The rest, a short-pay, a denial, a claim it cannot find, stop in a queue with the reason written out.",
  feature: {
    eyebrow: "The backlog",
    title: "Caught up first, then kept at zero.",
    body: "The pile cleared oldest dates of service first, so statements go out right. Then every day's EOBs posted before the office closes, with nothing added to the front desk's afternoon.",
  },
  cells: [
    {
      eyebrow: "The write-off",
      title: "The right adjustment on every line",
      body: "Each paid amount checked against the fee schedule for that plan; only the write-off the contract calls for.",
      mock: "ledger",
    },
    {
      eyebrow: "The queue",
      title: "Denials with the reason attached",
      body: "Short-pays and denials surface the same day, remark codes turned into plain sentences with the fix suggested.",
      mock: "queue",
    },
    {
      eyebrow: "The daily page",
      title: "One page at close of day",
      body: "What posted, what stopped and why, in numbers you already count. No dashboard login.",
      mock: "report",
    },
    {
      eyebrow: "The deposit",
      title: "Tied to the check it came in on",
      body: "Every batch posted adds up to its check or EFT. If they disagree, you hear the same day, not at month end.",
      mock: "deposit",
    },
  ] as { eyebrow: string; title: string; body: string; mock: "ledger" | "queue" | "report" | "deposit" }[],
};

/** the dark outcomes card */
export const outcomes = {
  tag: "Outcomes",
  headline: "What changes in the first month.",
  body: "The backlog counted and cleared, every day's EOBs posted the same day, and a short queue of denials with the reasons written out. You see it on one plain page at the end of each day.",
  cta: "How we compare",
  href: "#compare",
  stats: [
    { big: "Same day", label: "Every EOB posted the day it arrives" },
    { big: "0", label: "Backlog once the pile is cleared" },
    { big: "100%", label: "Lines checked against the fee schedule" },
  ],
};

/** the dark security card */
export const security = {
  tag: "Patient data",
  headline: "It works inside your software. Nothing leaves.",
  items: [
    "A login you issue and can revoke",
    "Nothing copied out, nothing trained on",
    "A BAA signed before it reads a single EOB",
  ],
  tiles: [
    { key: "hipaa", label: "HIPAA" },
    { key: "baa", label: "BAA signed" },
    { key: "login", label: "Your login" },
    { key: "audit", label: "Audit log" },
  ] as { key: "hipaa" | "baa" | "login" | "audit"; label: string }[],
  cta: "Ask us anything",
};

/** the indigo banner before the FAQ */
export const banner = {
  headline: "One call, before you pay for anything.",
  body: "Thirty minutes, no deck. We go through last month's EOBs with you: the backlog counted, the short-pays found, your software checked for fit.",
  cta: "Book the call",
  card: {
    title: "What we look at",
    rows: [
      { label: "The backlog", value: "Counted, not guessed" },
      { label: "Short-pays", value: "Found in last month's EOBs" },
      { label: "Your software", value: "Checked for fit" },
    ],
  },
};

/* ------------------------------------------------------------------ */
/* the page (/)                                                       */
/* ------------------------------------------------------------------ */

export const home = {
  badge: "EOB posting for dental practices",
  headline: "Every EOB posted",
  accent: "the day it arrives.",
  sub: "Dentable reads each EOB and ERA, finds the claim in your practice software, posts the payment line by line with the right write-off, and stops on anything it cannot vouch for. No backlog, no percent of collections, and one plain page of numbers at the end of every day.",

  /** the quiet strip under the hero */
  strip: {
    label: "Reads every format the payers send",
    items: ["ERAs", "Paper EOBs", "Portal PDFs", "Virtual cards", "Bulk checks"],
    note: "Every payer lays it out differently, and half of them still send paper. The agent reads all of it the same way, and ties every line back to the check or EFT it came in on.",
  },

  /** the dark band: the four beats of a posting day */
  grid: {
    headline: "It posts the clean ones.",
    accent: "It stops on the rest.",
    sub: "Most EOBs are straightforward: the claim is in your software, the amounts add up, and the write-off is what the fee schedule says. Those get posted line by line and closed. The rest, a short-pay, a denial, a claim it cannot find, stop in a queue with the reason written out, so whoever looks at them starts from the answer.",
    cards: {
      read: {
        title: "Read the way the payer sent it",
        body: "An ERA from the clearinghouse, a paper EOB scanned at the desk, a PDF pulled from a portal. Every line comes out the same: procedure, billed, allowed, paid, adjustment, patient share, and the remark codes.",
      },
      post: {
        title: "Posted line by line, not as a lump",
        body: "Each procedure gets its paid amount, the contractual write-off your fee schedule calls for, and its patient balance, on the right claim in your own software. If there is a secondary plan, the secondary claim goes out.",
      },
      stop: {
        title: "Stopped when it should be",
        body: "A denial, a payment under the fee schedule, a claim it cannot match, an EOB it has seen before. None of these get posted on a guess. They wait in one queue with the reason and the likely fix.",
      },
      tie: {
        title: "Tied to the deposit",
        body: "Every batch posted adds up to the check or EFT it came in on, and the day's page shows the two numbers side by side. If they disagree, you hear the same day, not at month end.",
      },
    },
    trio: TRIO,
  },

  /** the alternating bands: the backlog, the write-off, the queue, the page */
  benefits: [
    {
      id: "backlog",
      eyebrow: "The backlog",
      titleA: "Caught up first,",
      titleB: "then kept at zero.",
      lead: "A practice three weeks behind on posting is sending out three weeks of wrong statements: patients billed for what insurance already paid, or never billed for what they owe. The agent clears the pile oldest first, then posts each day's EOBs before the office closes.",
      items: [
        "The backlog cleared before anything else",
        "Oldest dates of service first, so statements go out right",
        "Then every day's EOBs posted the same day",
        "Nothing added to the front desk's afternoon",
      ],
      cta: "Talk to us",
      mockup: "backlog",
    },
    {
      id: "write-offs",
      eyebrow: "The write-off",
      titleA: "The right adjustment",
      titleB: "on every line.",
      lead: "The expensive posting mistakes are the quiet ones: a PPO write-off taken on a plan that did not require it, or a payment under the fee schedule accepted because nobody had time to look. The agent checks every line against the schedule for that plan, takes only the write-off the contract calls for, and flags the ones that come up short.",
      items: [
        "Every paid amount checked against the fee schedule",
        "Write-offs taken only where the plan requires them",
        "Short-pays flagged with the amount still owed",
        "Patient balances moved, not left hanging on the claim",
      ],
      cta: "Talk to us",
      mockup: "lines",
    },
    {
      id: "queue",
      eyebrow: "The queue",
      titleA: "Denials and short-pays,",
      titleB: "with the reason attached.",
      lead: "A denial buried in a stack of EOBs gets found at month end, if at all, and by then the appeal window is closing. Anything the agent will not post goes into one queue the same day, with the remark code turned into a plain sentence and the next step suggested.",
      items: [
        "Every denial surfaced the day it arrives",
        "Remark codes translated into a sentence",
        "The fix suggested: resubmit, attach, appeal, or bill the patient",
        "Ten minutes a day, not a Friday afternoon",
      ],
      cta: "Talk to us",
      mockup: "queue",
    },
    {
      id: "report",
      eyebrow: "The daily page",
      titleA: "One page a day,",
      titleB: "in numbers you already count.",
      lead: "What was posted, what it added up to, what stopped and why, and whether it ties to the deposit. Plain sentences at the end of each day, and a line every week on where the backlog and the short-pays stand.",
      items: [
        "Posted, stopped, and the deposit it ties to",
        "Short-pays and denials as a running total",
        "Plain sentences, no dashboard login",
      ],
      cta: "Talk to us",
      mockup: "report",
    },
  ] as Benefit[],

  /** the part that makes the rest believable */
  honest: {
    eyebrow: "The honest part",
    headline: "It will not post what it cannot vouch for.",
    body: "Some EOBs are genuinely ambiguous: the payer split a claim two ways, the patient has two plans, someone posted half of it by hand last Tuesday. Those stop and wait for a person, and in the first weeks that queue is longer than it will be. What you end up with is a ledger where every posted line matches a line on an EOB, and a short list of the ones that did not. If your posting is already clean and current, we will say so on the call and leave you alone.",
  } as HonestBlock,

  compare: {
    headline: "How we compare",
    sub: "The same job a billing company or a good biller would do, shaped differently: posted the day it lands, priced flat, and checked line by line rather than in batches.",
    columns: ["A billing company", "Another hire", "Doing it yourself"],
    rows: [
      {
        feature: "Posted the day the EOB arrives",
        cells: [
          { label: "Two to five days", tone: "amber" },
          { label: "When the queue allows", tone: "amber" },
          { label: "After the last patient", tone: "amber" },
        ],
      },
      {
        feature: "Every line checked against the fee schedule",
        cells: [
          { label: "Spot checks", tone: "amber" },
          { label: "When there is time", tone: "amber" },
          false,
        ],
      },
      {
        feature: "Denials surfaced the same day, with the reason",
        cells: [
          { label: "In a monthly report", tone: "amber" },
          true,
          { label: "If you notice", tone: "amber" },
        ],
      },
      {
        feature: "A flat price, not a percent of collections",
        cells: [
          { label: "Percent of collections", tone: "red" },
          { label: "Salary and benefits", tone: "amber" },
          true,
        ],
      },
      {
        feature: "Cancel any month",
        cells: [
          { label: "Annual contract", tone: "red" },
          { label: "Notice period", tone: "amber" },
          true,
        ],
      },
      {
        feature: "Nothing leaves your own software",
        cells: [{ label: "Read the contract", tone: "amber" }, true, true],
      },
    ],
  } as CompareBlock,

  pricing: {
    headline: "One price, agreed on a call",
    sub: "No menu of tiers and no number invented on a website. Thirty minutes, your practice, and a figure that stays flat however many EOBs the month brings.",
    dark: {
      tag: "The whole job",
      big: "One price",
      under: "Agreed on the call · the same every month",
      breakdownLabel: "How it is shaped",
      breakdown: [
        { label: "Percent of collections", value: "None" },
        { label: "Price as the EOBs pile up", value: "The same" },
        { label: "Contract", value: "Cancel any month" },
      ],
      includedLabel: "Included",
      included: [
        "ERA and paper EOB posting",
        "Line-by-line write-offs",
        "Fee schedule checks",
        "Secondary claims",
        "The denial queue",
        "Deposit reconciliation",
        "The backlog, cleared",
        "The daily page",
      ],
      cta: "Talk to us",
      note: "Thirty minutes, no deck. We will tell you how far behind you are before we tell you a price.",
    },
    light: {
      tag: "First step",
      big: "One call",
      under: "We go through last month's EOBs with you before you pay for anything",
      breakdownLabel: "What we look at",
      breakdown: [
        { label: "The backlog", value: "Counted, not guessed" },
        { label: "Short-pays", value: "Found in last month's EOBs" },
        { label: "Your software", value: "Checked for fit" },
      ],
      includedLabel: "Bring",
      included: ["Last month's EOBs", "Your fee schedules", "Whoever posts today"],
      cta: "Book the call",
      note: "If your posting is already clean and current, we will say so and leave you alone.",
    },
  } as PricingBlock,

  faq: [
    {
      q: "What does the agent actually do?",
      a: "It reads each EOB or ERA, finds the claim in your practice software, posts the payment line by line with the write-off your fee schedule calls for, moves the balance to the patient, and closes the claim. Anything it is not sure about goes into a queue with the reason, not into the ledger.",
    },
    {
      q: "Which practice management software does it work with?",
      a: "Dentrix, Eaglesoft, Open Dental and the cloud systems are the usual answers. Which one you run, and how it is set up, is the first thing we check on the call, before anything is agreed or paid for.",
    },
    {
      q: "Does it post without a person looking?",
      a: "It posts the clean ones: the EOB matches a claim, the amounts add up, and the write-off is what the fee schedule says. Everything else stops and waits for a person. You decide where that line sits, and you can move it as trust builds.",
    },
    {
      q: "What about paper EOBs?",
      a: "Scan them or forward the PDF. The agent reads a paper EOB the same way it reads an ERA. It just takes the check number from the page instead of the file.",
    },
    {
      q: "Is this an AI or a person?",
      a: "The posting is software. A person sets it up for your practice, works the queue alongside your office manager in the first weeks, and stays reachable. You are never left arguing with a bot about your own ledger.",
    },
    {
      q: "What does it cost?",
      a: "One number a month, agreed on the call before anything starts. It is not a percent of collections, and it does not go up because a good month brought in more EOBs.",
    },
    {
      q: "Is patient data safe?",
      a: "The agent works inside your own practice software, under a login you issue and can revoke, and nothing is copied out or trained on. We sign a business associate agreement before it reads a single EOB, and every line it posts is logged in your ledger like any other user's.",
    },
    {
      q: "How fast can it start?",
      a: "Setup takes days, not weeks: a login, your fee schedules, and where the EOBs come in. If there is a backlog, that goes first, oldest dates of service before anything else, so statements start going out right.",
    },
    {
      q: "What happens if we leave?",
      a: "Everything is already in your software. Cancel any month, the ledger stays exactly as posted, and the queue exports as a list for whoever picks it up next.",
    },
  ] as FaqItem[],
};
