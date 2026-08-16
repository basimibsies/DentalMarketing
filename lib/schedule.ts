/**
 * A Tuesday in Operatory 2. `open` rows book themselves on the page,
 * in `order` — 2 o'clock lands last, because it's the one in the headline.
 */
export type ScheduleRow =
  | { time: string; kind: "booked" | "lunch"; label: string }
  | {
      time: string;
      kind: "open";
      who: string;
      label: string;
      source: string;
      /** production credited to the practice when the slot books */
      worth: number;
      order: number;
      hero?: boolean;
    };

export const scheduleRows: ScheduleRow[] = [
  { time: "8:00", kind: "booked", label: "Hygiene · 6-month recall" },
  {
    time: "9:00",
    kind: "open",
    who: "New patient",
    label: "implant consult",
    source: "Google Ads",
    worth: 2400,
    order: 1,
  },
  { time: "10:00", kind: "booked", label: "Crown seat" },
  {
    time: "11:00",
    kind: "open",
    who: "New patient",
    label: "emergency, same day",
    source: "Maps",
    worth: 340,
    order: 2,
  },
  { time: "12:00", kind: "lunch", label: "Lunch" },
  {
    time: "1:00",
    kind: "open",
    who: "New patient",
    label: "Invisalign assessment",
    source: "Website form",
    worth: 1850,
    order: 4,
  },
  {
    time: "2:00",
    kind: "open",
    who: "New patient",
    label: "whitening + hygiene",
    source: "Missed-call text",
    worth: 690,
    order: 5,
    hero: true,
  },
  { time: "3:00", kind: "booked", label: "Root canal · #19" },
  {
    time: "4:00",
    kind: "open",
    who: "Returning",
    label: "recall 8 months due",
    source: "Recall SMS",
    worth: 220,
    order: 3,
  },
];

export const openRowCount = scheduleRows.filter((r) => r.kind === "open").length;
