export type CommitteeMember = {
  seat: string;
  profile: string;
  name: string | null;
  title?: string | null;
  firm?: string | null;
};

export const committee: CommitteeMember[] = [
  {
    seat: "Investment",
    profile:
      "Partner, CVC Capital Partners. Sits the investment committee on lower mid-market deals.",
    name: null,
  },
  {
    seat: "Credit",
    profile:
      "Managing Director, Goldman Sachs. Leveraged finance for UK mid-market sponsor debt.",
    name: null,
  },
  {
    seat: "Capital",
    profile: "Principal, Blackstone. Direct private equity investment.",
    name: null,
  },
];
