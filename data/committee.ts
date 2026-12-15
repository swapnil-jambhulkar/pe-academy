export type CommitteeMember = {
  seat: string;
  sector: string;
  firm: string;
  profile: string;
  name: string | null;
  title?: string | null;
};

export const committee: CommitteeMember[] = [
  {
    seat: "Investment",
    sector: "Private equity",
    firm: "CVC Capital Partners",
    profile: "Partner. Sits the investment committee on lower mid-market deals.",
    name: null,
  },
  {
    seat: "Credit",
    sector: "Investment banking",
    firm: "Goldman Sachs",
    profile: "Managing Director. Leveraged finance for UK mid-market sponsor debt.",
    name: null,
  },
  {
    seat: "Capital",
    sector: "Private equity",
    firm: "Blackstone",
    profile: "Principal. Direct private equity investment.",
    name: null,
  },
];
