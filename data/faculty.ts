export type FacultyMember = {
  week: 6 | 7 | 12;
  seat: string;
  sector: string;
  firm: string;
  profile: string;
  name: string | null;
  title?: string | null;
};

export const faculty: FacultyMember[] = [
  {
    week: 6,
    seat: "Transaction services",
    sector: "Transaction services",
    firm: "Deloitte",
    profile: "Partner. Scopes financial diligence the way a principal uses it.",
    name: null,
  },
  {
    week: 7,
    seat: "Credit",
    sector: "Leveraged finance",
    firm: "Barclays",
    profile: "Director. Leveraged finance for UK mid-market sponsor deals.",
    name: null,
  },
  {
    week: 12,
    seat: "Counsel",
    sector: "Corporate law",
    firm: "Freshfields",
    profile: "Partner. Locked box, completion accounts, and the sale and purchase agreement.",
    name: null,
  },
];
