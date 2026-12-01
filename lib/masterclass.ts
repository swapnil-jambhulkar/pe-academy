/** Free PE Masterclass: a six-hour course on networking, behaviourals, and technicals. */

import { MASTERCLASS_PARTS } from "@/lib/masterclass-curriculum";

export { MASTERCLASS_PARTS };

export const MASTERCLASS = {
  slug: "/masterclass",
  shortName: "PE Masterclass",
  name: "The Private Equity Masterclass",
  durationLabel: "6 hours",
  durationIso: "PT6H",
  tagline: "Networking, behaviourals, and technicals for a private equity seat.",
  body: "One course. Free. Six hours. The same three components that decide a finance interview, rebuilt for private equity: networking, behaviourals, and technicals. Then a thirty-day action plan.",
  /** Set this when the recorded lecture is published. Leave empty to teach from the written chapters. */
  youtubeId: "",
} as const;

export type MasterclassLesson = {
  id: string;
  title: string;
  startLabel: string;
  startSeconds: number;
  durationLabel: string;
  summary: string;
  teaching: string[];
};

export type MasterclassPart = {
  id: string;
  part: string;
  title: string;
  durationLabel: string;
  analog: string;
  lessons: MasterclassLesson[];
};

export const MASTERCLASS_PILLARS = [
  {
    title: "Networking",
    body: "How a PE seat is actually filled: on-cycle, off-cycle, headhunters, the deal sheet, and outreach that is not a coffee-chat habit.",
  },
  {
    title: "Behaviourals",
    body: "Why PE, an eight-minute deal walk, and stories a partner can test. Unique, specific, and short.",
  },
  {
    title: "Technicals",
    body: "Statements, equity versus enterprise value, returns, a paper LBO, then diligence and the investment committee.",
  },
] as const;

export const MASTERCLASS_RESOURCES = [
  {
    title: "Deal sheet",
    body: "One page. Role, transaction type, your workstreams, outcome. Nothing you cannot defend.",
  },
  {
    title: "Paper LBO loop",
    body: "Entry, sources and uses, cash generation, debt paydown, exit, MOIC, IRR. Repeat until it is automatic.",
  },
  {
    title: "Kill-test list",
    body: "Concentration, retention, related parties, working capital, management integrity. Write the pass case before the model.",
  },
  {
    title: "Memo spine",
    body: "Recommendation, cheque, three risks, hundred-day actions. Model in the appendix.",
  },
] as const;

export const MASTERCLASS_FAQ = [
  {
    question: "Is the masterclass free?",
    answer:
      "Yes. The PE Masterclass is free. The Day One Simulator is free. GCPE and PGP are paid and by application.",
  },
  {
    question: "How long is it?",
    answer:
      "Six hours. Networking, behaviourals, and technicals, then a short action plan. Take it in one sitting or one part at a time. Timestamps match the recorded lecture when that file is published.",
  },
  {
    question: "Is this the same as GCPE or PGP?",
    answer:
      "No. This is the map: hiring process, interview judgment, LBO technicals, diligence, and an action plan. GCPE is the twelve-week sprint. PGP is the forty-eight-week full-cycle track. Both are live deal work judged by an investment committee.",
  },
  {
    question: "Do I need prior PE experience?",
    answer:
      "You need deal exposure and the ability to follow an LBO. This is not a student crash course and it does not teach Excel from cell A1.",
  },
  {
    question: "Will this get me a PE offer?",
    answer:
      "No course can promise an offer. This one is built so you stop wasting cycles on IB-style networking theatre and start producing work a fund can test.",
  },
] as const;

export function flattenLessons(): MasterclassLesson[] {
  return MASTERCLASS_PARTS.flatMap((part) => part.lessons);
}
