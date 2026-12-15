import type { Metadata } from "next";
import Link from "next/link";
import { ArrowRight } from "lucide-react";
import { Button } from "@/components/ui/button";
import { APPRENTICESHIP, formatNextCohortStart, GCPE, PAID_PROGRAMME_NOTE } from "@/lib/programmes";
import { ProgrammeSteps } from "@/components/sections/ProgrammeChooser";

export const dynamic = "force-dynamic";

const weeks = [
  {
    week: "01",
    title: "Lower-middle market buyout architecture",
    body: "The same opening as GCPE. What a buyout is, one public company read as a principal would, then the first LBO workshop.",
  },
  {
    week: "02",
    title: "Forensic three-statement LBO",
    body: "Build the model from the template. Finish it on a case. Then a review of whether it closes.",
  },
  {
    week: "03",
    title: "Commercial diligence",
    body: "One industry. Who buys, who competes, and whether a fund should care. A short thesis, then a sourcing discussion.",
  },
  {
    week: "04",
    title: "The file",
    body: "A live-style opportunity, the same kind of sprint GCPE uses in week four. A short screening memo: proceed, or pass.",
  },
  {
    week: "05",
    title: "Active diligence",
    body: "The numbers and the market on that file. A weekly review. You see how the same file is read by someone who has done it before.",
  },
  {
    week: "06",
    title: "Where the file stands",
    body: "Competition, the people, and a note on what you would do next. GCPE carries this file on to the investment committee in week eight.",
  },
] as const;

const forYou = [
  "You are a final-year student, or in the first years of audit, consulting, corporate finance, or a junior finance seat.",
  "You can give eight to ten hours a week, including a weekend session.",
  "You do not already have an investment banking seat, and you do not need one to start.",
];

const notRequired = [
  "A finished LBO model",
  "An investment banking internship",
  "A finance degree",
];

export async function generateMetadata(): Promise<Metadata> {
  const nextCohort = formatNextCohortStart("long");
  const description = `PE Apprenticeship: a six-week foundational programme for students and early-career candidates. First model, a sector note, and one file you present. Next cohort ${nextCohort}.`;
  return {
    title: "PE Apprenticeship | 6-Week Foundational Programme",
    description,
    alternates: { canonical: "/apprenticeship" },
    openGraph: {
      title: "PE Apprenticeship | Norland Academy",
      description,
      url: "/apprenticeship",
      type: "website",
    },
  };
}

export default function ApprenticeshipPage() {
  const nextCohort = formatNextCohortStart("long");

  return (
    <div>
      <section className="pt-28 pb-16 bg-white text-black border-b border-gray-200">
        <div className="container mx-auto px-4 sm:px-6 lg:px-8 max-w-5xl">
          <p className="text-xs font-semibold tracking-[0.2em] uppercase text-gray-500 mb-3">
            {APPRENTICESHIP.fullName}
          </p>
          <h1 className="font-heading text-4xl sm:text-5xl md:text-6xl leading-[1.05] mb-5 max-w-4xl">
            Six weeks. The first model. One file you defend.
          </h1>
          <div className="mb-8 max-w-3xl">
            <ProgrammeSteps current="apprenticeship" />
          </div>
          <p className="text-base sm:text-lg text-gray-800 leading-relaxed mb-3 max-w-2xl">
            The PE Apprenticeship is the foundational programme for students and early-career candidates. It is not a
            lecture series, and it is not a placement scheme.
          </p>
          <p className="text-sm text-gray-600 mb-8 max-w-2xl">
            Remote. Weekend sessions. Eight to ten hours a week. Next cohort: {nextCohort}. {PAID_PROGRAMME_NOTE}
          </p>
          <div className="flex flex-wrap gap-3 mb-8">
            <Button className="bg-black text-white hover:bg-gray-900" asChild>
              <Link href={`${APPRENTICESHIP.applySlug}#application`}>
                Apply for the Apprenticeship
                <ArrowRight className="ml-2 h-4 w-4" />
              </Link>
            </Button>
            <Button variant="outline" className="border-black text-black hover:bg-gray-100" asChild>
              <a href="#weeks">See the six weeks</a>
            </Button>
          </div>
          <dl className="grid sm:grid-cols-3 gap-4 max-w-3xl text-sm">
            <div className="border border-gray-200 p-4">
              <dt className="text-[10px] font-semibold uppercase tracking-[0.14em] text-gray-500 mb-1">Length</dt>
              <dd className="text-black">{APPRENTICESHIP.duration}</dd>
            </div>
            <div className="border border-gray-200 p-4">
              <dt className="text-[10px] font-semibold uppercase tracking-[0.14em] text-gray-500 mb-1">Seats</dt>
              <dd className="text-black">{APPRENTICESHIP.admissionsNote}</dd>
            </div>
            <div className="border border-gray-200 p-4">
              <dt className="text-[10px] font-semibold uppercase tracking-[0.14em] text-gray-500 mb-1">Hours</dt>
              <dd className="text-black">8 to 10 a week</dd>
            </div>
          </dl>
        </div>
      </section>

      <section className="py-16 md:py-20 bg-gray-50 border-b border-gray-200">
        <div className="container mx-auto px-4 sm:px-6 lg:px-8 max-w-5xl">
          <div className="grid md:grid-cols-2 gap-10">
            <div>
              <p className="text-xs font-semibold tracking-[0.2em] uppercase text-gray-500 mb-3">Who it is for</p>
              <h2 className="text-2xl sm:text-3xl font-heading font-bold text-black mb-6">
                Early career. Or still a student.
              </h2>
              <ul className="space-y-3 text-gray-800 leading-relaxed">
                {forYou.map((line) => (
                  <li key={line}>{line}</li>
                ))}
              </ul>
            </div>
            <div>
              <p className="text-xs font-semibold tracking-[0.2em] uppercase text-gray-500 mb-3">Not required</p>
              <h2 className="text-2xl sm:text-3xl font-heading font-bold text-black mb-6">You can start without these.</h2>
              <ul className="space-y-3 text-gray-800 leading-relaxed">
                {notRequired.map((line) => (
                  <li key={line}>{line}</li>
                ))}
              </ul>
              <p className="mt-6 text-sm text-gray-600 leading-relaxed">
                We do not place anyone, and we do not claim to. You leave with work you did: a model, a note, and a
                recommendation.
              </p>
            </div>
          </div>
        </div>
      </section>

      <section id="weeks" className="py-16 md:py-20 bg-white border-b border-gray-200 scroll-mt-24">
        <div className="container mx-auto px-4 sm:px-6 lg:px-8 max-w-5xl">
          <p className="text-xs font-semibold tracking-[0.2em] uppercase text-gray-500 mb-3">The six weeks</p>
          <h2 className="text-2xl sm:text-3xl font-heading font-bold text-black mb-4">
            The opening six weeks of GCPE.
          </h2>
          <p className="text-gray-700 leading-relaxed max-w-2xl mb-10">
            Weeks one to six follow the Graduate Certificate. The twelve-week programme continues the same file through
            structuring and the examination. This cohort stops at week six.
          </p>
          <ol className="divide-y divide-gray-200 border-y border-gray-200">
            {weeks.map((item) => (
              <li key={item.week} className="grid sm:grid-cols-[4rem_1fr] gap-2 sm:gap-6 py-5">
                <p className="font-mono text-sm text-gray-400">{item.week}</p>
                <div>
                  <h3 className="font-heading text-xl font-semibold text-black mb-1">{item.title}</h3>
                  <p className="text-sm text-gray-700 leading-relaxed">{item.body}</p>
                </div>
              </li>
            ))}
          </ol>
        </div>
      </section>

      <section className="py-16 md:py-20 bg-gray-50 border-b border-gray-200">
        <div className="container mx-auto px-4 sm:px-6 lg:px-8 max-w-3xl">
          <p className="text-xs font-semibold tracking-[0.2em] uppercase text-gray-500 mb-3">After six weeks</p>
          <h2 className="text-2xl sm:text-3xl font-heading font-bold text-black mb-4">
            GCPE is the longer technical sprint.
          </h2>
          <p className="text-gray-700 leading-relaxed mb-6">
            The Apprenticeship is the start. {GCPE.shortName} is twelve weeks, for people who want the fuller technical
            desk after this. {GCPE.name} is a separate application.
          </p>
          <Link href={GCPE.slug} className="text-sm font-medium text-black underline underline-offset-4">
            Read {GCPE.shortName}
          </Link>
        </div>
      </section>

      <section className="py-16 bg-black text-white">
        <div className="container mx-auto px-4 sm:px-6 lg:px-8 max-w-2xl text-center">
          <h2 className="font-heading text-3xl sm:text-4xl mb-4">Apply for the six-week cohort.</h2>
          <p className="text-white/75 leading-relaxed mb-8">
            Next cohort: {nextCohort}. Applications are read individually. Most are declined. {PAID_PROGRAMME_NOTE}
          </p>
          <Button className="bg-white text-black hover:bg-gray-100" asChild>
            <Link href={`${APPRENTICESHIP.applySlug}#application`}>
              Apply for the Apprenticeship
              <ArrowRight className="ml-2 h-4 w-4" />
            </Link>
          </Button>
        </div>
      </section>
    </div>
  );
}
