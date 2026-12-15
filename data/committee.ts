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
      "Partner at a leading European buyout firm. Sits the investment committee on lower mid-market deals.",
    name: null,
  },
  {
    seat: "Credit",
    profile:
      "Managing director, leveraged finance at a bulge-bracket bank. Underwrites sponsor debt in the UK mid-market.",
    name: null,
  },
  {
    seat: "Capital",
    profile:
      "Former principal at a global private equity house. Now leads direct investment for a family office.",
    name: null,
  },
];
