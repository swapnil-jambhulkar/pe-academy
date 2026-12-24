/** Shared programme definitions for marketing pages and homepage. */

export const PAID_PROGRAMME_NOTE = "Published fees depend on location. Where no fee is shown, tuition is confirmed at offer.";

/** Official Academy application form (Google Forms). Responses collect in the linked sheet. */
export const APPLY_FORM_URL = "https://forms.gle/KNGYMiFAVYg6j72u8";

/** First day of the calendar month after `from` (default: now). */
export function getNextCohortStartDate(from: Date = new Date()): Date {
  return new Date(from.getFullYear(), from.getMonth() + 1, 1);
}

/** Display label for next cohort start, e.g. "October 2026" or "Oct 2026". */
export function formatNextCohortStart(
  style: "long" | "short" = "long",
  from: Date = new Date(),
): string {
  return getNextCohortStartDate(from).toLocaleDateString("en-GB", {
    month: style === "long" ? "long" : "short",
    year: "numeric",
  });
}

/** Next cohort start month. Always the following calendar month. */
export const NEXT_COHORT_START = formatNextCohortStart("long");

export const ACADEMY_SHARED = {
  intro:
    "Three programmes, in order. Six weeks is the Private Equity Technical Bootcamp, for students and early-career candidates. Twelve weeks is GCPE, the technical sprint. Forty-eight weeks is PGP, for people who already execute deals. None of them is a lecture course.",
  outcomes: [
    {
      title: "Work you do",
      body: "A model, a written note, and a recommendation you present.",
    },
    {
      title: "A review of that work",
      body: "Feedback on the file. Not a mark on a lecture.",
    },
    {
      title: "No placement",
      body: "You leave with the work. We do not place anyone, and we do not claim to.",
    },
  ],
} as const;

/** Private Equity Technical Bootcamp: 6-week foundational programme. Public URL stays /apprenticeship. */
export const APPRENTICESHIP = {
  id: "apprenticeship",
  slug: "/apprenticeship",
  applySlug: APPLY_FORM_URL,
  shortName: "Technical Bootcamp",
  name: "Private Equity Technical Bootcamp",
  fullName: "Private Equity Technical Bootcamp, six weeks",
  weeks: 6,
  duration: "Six weeks",
  formatLabel: "Six-week technical bootcamp",
  seats: 20,
  tagline: "For students and early-career candidates. The work starts here.",
  admissionsNote: "Twenty seats. By application.",
  focus:
    "The opening six weeks of GCPE: buyout architecture, a first LBO, commercial diligence, and one file.",
  outcome:
    "A first model, a written thesis, and a recommendation you have defended. Not a placement.",
} as const;

/** GCPE: 12-week technical sprint. */
export const GCPE = {
  id: "gcpe",
  slug: "/gcpe",
  applySlug: APPLY_FORM_URL,
  shortName: "GCPE",
  name: "Graduate Certificate in Private Equity",
  fullName: "GCPE · Graduate Certificate in Private Equity",
  weeks: 12,
  duration: "Twelve weeks",
  formatLabel: "12-Week Sprint",
  seats: 10,
  tagline: "Forensic modelling, diligence, and VDR sprints on live deals.",
  admissionsNote: "Ten seats. By application.",
  focus:
    "Forensic three-statement LBO modelling, commercial due diligence, and raw virtual data room sprints.",
  outcome:
    "Structure lower-middle-market buyouts and defend your investment memoranda in front of a live investment committee.",
} as const;

/**
 * PGP: 48-week full-cycle track.
 * Site pages that still say "Principal Programme" map to this offering over time.
 */
export const PGP = {
  id: "pgp",
  slug: "/pgp",
  applySlug: APPLY_FORM_URL,
  shortName: "PGP",
  name: "Post-Graduate Programme",
  fullName: "PGP · Post-Graduate Programme",
  weeks: 48,
  duration: "Forty-eight weeks",
  formatLabel: "48-Week Full-Cycle Track",
  seats: null as number | null,
  tagline: "The complete lifecycle of an acquisition.",
  admissionsNote: "By application.",
  focus: "The complete lifecycle of an acquisition.",
  outcome:
    "Run four to five real transactions end to end: initial deal sourcing, capital layering, locked-box mechanisms, and post-acquisition value creation.",
} as const;

/**
 * Compatibility export for existing marketing pages.
 * Prefer GCPE or PGP for new copy. This remains the primary paid cohort reference until pages are migrated.
 */
export const PROGRAMME = {
  id: "pgp",
  slug: "/pgp",
  applySlug: APPLY_FORM_URL,
  shortName: "PGP",
  name: "The Principal Programme",
  fullName: "PGP · The Principal Programme",
  duration: "Forty-eight weeks",
  seats: 5,
  tagline: "You have executed deals and never owned one.",
  admissionsNote: "By application.",
  dealUniverse: "£5 to £30 million owner-managed UK businesses",
  dealUniverseDetail:
    "No CIM. No banker book. Proprietary outreach to owner-managers. Lower mid-market and independent-sponsor process, not mega-fund auctions.",
} as const;

export const SIMULATOR = {
  slug: "/simulator",
  name: "Day One Analyst Simulator",
  tagline: "Prove execution before you apply",
  body: "A mock secure workstation: Outlook, VDR, and live deal judgment calls. Test how you decide under time pressure before you apply.",
} as const;
