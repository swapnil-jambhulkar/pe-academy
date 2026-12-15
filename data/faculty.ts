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
      "Partner, Deloitte. Transaction services. Scopes financial diligence the way a principal uses it.",
    name: null,
  },
  {
    week: 7,
    seat: "Credit",
    profile: "Director, Barclays. Leveraged finance for UK mid-market sponsor deals.",
    name: null,
  },
  {
    week: 12,
    seat: "Counsel",
    profile:
      "Partner, Freshfields. Locked box, completion accounts, and the sale and purchase agreement.",
    name: null,
  },
];
