/** Free PE Masterclass: a 4 hour 20 minute course modelled on a single long-form recruiting masterclass. */

export const MASTERCLASS = {
  slug: "/masterclass",
  shortName: "PE Masterclass",
  name: "The Private Equity Masterclass",
  durationLabel: "4 hours 20 minutes",
  durationIso: "PT4H20M",
  tagline: "How PE hiring works, how a paper LBO is built, and how a deal is killed or defended.",
  body: "One course. Free. Built for people who have sat on a deal team and have not yet owned the recommendation. Three components: process, judgment, and LBO technicals. Then an action plan.",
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

import { MASTERCLASS_PARTS } from "@/lib/masterclass-curriculum";

export { MASTERCLASS_PARTS };

export const MASTERCLASS_PILLARS = [
  {
    title: "Process",
    body: "On-cycle, off-cycle, headhunters, and the deal sheet. PE recruiting is not campus IB with extra modelling.",
  },
  {
    title: "Judgment",
    body: "Walking a deal, writing a kill argument, and surviving a commercial discussion that is not a textbook case.",
  },
  {
    title: "Technicals",
    body: "Paper LBO, returns, debt capacity, and the three-statement logic interviewers actually fail people on.",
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
      "Four hours and twenty minutes across six parts. You can take it in one sitting or one part at a time. The timestamps are built for a single recorded lecture when that file is published.",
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
