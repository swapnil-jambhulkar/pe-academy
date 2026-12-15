export type FacultyMember = {
  week: 6 | 7 | 12;
  seat: string;
  profile: string;
  name: string | null;
  title?: string | null;
  firm?: string | null;
};

export const faculty: FacultyMember[] = [
  {
    week: 6,
    seat: "Transaction services",
    profile:
      "Partner, transaction services at a Big Four firm. Scopes financial diligence the way a principal uses it.",
    name: null,
  },
  {
    week: 7,
    seat: "Credit",
    profile:
      "Director, leveraged finance at a bank that underwrites UK mid-market sponsor deals.",
    name: null,
  },
  {
    week: 12,
    seat: "Counsel",
    profile:
      "Partner, corporate law at a leading City firm. Locked box, completion accounts, and the sale and purchase agreement.",
    name: null,
  },
];
