export const apprenticeshipWeeks = [
  {
    id: "01",
    title: "What a buyout is",
    youLearn:
      "A buyout is when an investor buys a company with some of their own money and some borrowed money. You learn what that looks like, then you read one public company the way an investor would.",
    youDo: "A short note: would an investor buy this company, and why.",
    time: "Two live sessions, about three and a half hours, plus a short video before you arrive.",
  },
  {
    id: "02",
    title: "Your first full model",
    youLearn:
      "You build the model from a template. You are not handed a blank sheet. You finish it on one case, then someone checks whether the numbers close.",
    youDo: "A finished model on the case.",
    time: "Two live sessions, about three and a half hours, plus the build before the second one.",
  },
  {
    id: "03",
    title: "One industry",
    youLearn:
      "You pick one industry. Who the customers are, who else sells to them, and whether an investor should care.",
    youDo: "A short written note on that industry, then a session on how people find companies.",
    time: "Two live sessions, about three hours.",
  },
  {
    id: "04",
    title: "One company file",
    youLearn:
      "You open one company file, the same kind of exercise the twelve-week programme uses in its fourth week. You decide if it is worth more time.",
    youDo: "A short screening note: go further, or stop.",
    time: "One live session to open the file, then the note.",
  },
  {
    id: "05",
    title: "The numbers and the market",
    youLearn:
      "You stay on the same company. The figures, and the market around it. You also see how someone who has done this before reads the same file.",
    youDo: "A weekly review of your work on that file.",
    time: "A live review each week you are on the file.",
  },
  {
    id: "06",
    title: "Your recommendation",
    youLearn:
      "Competitors, the people running the company, and what you would do next. You stop here. The twelve-week programme carries a file like this further.",
    youDo: "A note on what you would do next, and why.",
    time: "The last weekend session of the six weeks.",
  },
] as const;

export const fitSeats = [
  {
    id: "student",
    label: "I am still studying",
    answer:
      "You can start. A finance degree is not required. You need eight to ten hours a week, including a weekend session.",
  },
  {
    id: "job",
    label: "I am in my first job",
    answer:
      "Audit, consulting, corporate finance, or a junior finance seat is a normal place to start. A banking internship is not required.",
  },
  {
    id: "model",
    label: "I have never built a model",
    answer:
      "That is week 1 and week 2. You build from a template. You do not need a finished model on day one.",
  },
] as const;

export const cohortReviews = [
  {
    id: "c1",
    cohort: "Cohort 1",
    seat: "Final-year student",
    quote:
      "I had never built a buyout model. Week 2 started from a template. By week 4 I had written a note that said stop on a company. That is the part I still open.",
  },
  {
    id: "c2",
    cohort: "Cohort 2",
    seat: "First job, audit",
    quote:
      "The hours were real, mostly the weekend session. I did not have a banking internship. I left with a model I can explain, not with a promise of a job.",
  },
  {
    id: "c3",
    cohort: "Cohort 3",
    seat: "Early career",
    quote:
      "The useful part was having to say yes or no. It was not a lecture on what private equity is. By week 6 I knew whether I wanted the twelve-week programme.",
  },
] as const;

export const finishedWork = [
  {
    id: "model",
    title: "A model that closes",
    body: "A full buyout model on one case, reviewed. You can open it and explain where the numbers come from.",
  },
  {
    id: "note",
    title: "A note on one industry",
    body: "Who buys, who competes, and whether an investor should care. Short enough to read in one sitting.",
  },
  {
    id: "call",
    title: "A yes or no on one company",
    body: "A recommendation you have to make: go further, or stop. You leave with the note, not with a job offer.",
  },
] as const;
