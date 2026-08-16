/**
 * Everything you'd swap when this becomes your brand.
 */
export const site = {
  name: "Chairside",
  email: "hello@chairside.co",
  tagline: "AI agents · private dental practices",
  promise: "One practice per postcode · No lock-in after month three",
};

/** Every CTA on the page books through this link. */
export const bookingHref = "https://cal.com/basim-ibsies-o4m3pi/30min";

/**
 * Hero video. Drop your file in /public (e.g. /public/hero.mp4) and set
 * src to "/hero.mp4" — optionally a poster image the same way. While src
 * is empty the page shows a styled placeholder frame.
 */
export const heroVideo = {
  src: "",
  poster: "",
  caption: "How a Tuesday fills — 90 seconds",
};

export type ServiceVignette =
  | "maps"
  | "ads"
  | "sms"
  | "recall"
  | "reviews"
  | "report";

export const services: {
  eyebrow: string;
  title: string;
  body: string;
  /** the money-or-time line under each agent */
  impact: string;
  vignette: ServiceVignette;
}[] = [
  {
    eyebrow: "Search",
    title: "The Search Agent",
    body: "Holds your spot in the Maps three-pack for “dentist near me.” Fresh photos, posts, Q&A and review replies, every day — the upkeep an agency used to bill you monthly for.",
    impact: "Saves the SEO retainer",
    vignette: "maps",
  },
  {
    eyebrow: "Ads",
    title: "The Ads Agent",
    body: "Rebalances your spend every night by procedure value. Implants, ortho and emergencies get the budget; cheap clicks that never book get cut.",
    impact: "Every dollar bids on case value",
    vignette: "ads",
  },
  {
    eyebrow: "Phones",
    title: "The Phone Agent",
    body: "Texts back every missed call within minutes and books straight into your open slots — before the caller reaches the next practice on the list.",
    impact: "Recovers the calls your front desk can't catch",
    vignette: "sms",
  },
  {
    eyebrow: "Recall",
    title: "The Recall Agent",
    body: "Works your lapsed recall list by SMS and email — politely, persistently — until the slot actually has a name in it.",
    impact: "Fills hygiene columns from patients you already have",
    vignette: "recall",
  },
  {
    eyebrow: "Reviews",
    title: "The Review Agent",
    body: "Asks happy patients at exactly the right moment, and routes unhappy drafts to you in private before they go public.",
    impact: "Compounds your rating while you drill",
    vignette: "reviews",
  },
  {
    eyebrow: "Reporting",
    title: "The Report Agent",
    body: "Writes the one-pager: slots filled, production booked, cost per appointment, and what changes next month.",
    impact: "Fifteen minutes a month, no dashboards",
    vignette: "report",
  },
];

