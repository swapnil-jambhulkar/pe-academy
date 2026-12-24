import type { Metadata } from "next";
import Link from "next/link";
import { ArrowRight } from "lucide-react";
import { Button } from "@/components/ui/button";
import ProgrammeHero from "@/components/programme/ProgrammeHero";
import ApprenticeshipFit from "@/components/programme/ApprenticeshipFit";
import ApprenticeshipWeeks from "@/components/programme/ApprenticeshipWeeks";
import ApprenticeshipWork from "@/components/programme/ApprenticeshipWork";
import ApprenticeshipApplyBar from "@/components/programme/ApprenticeshipApplyBar";
import ApprenticeshipCampuses from "@/components/programme/ApprenticeshipCampuses";
import ApprenticeshipReviews from "@/components/programme/ApprenticeshipReviews";
import ApprenticeshipWorth from "@/components/programme/ApprenticeshipWorth";
import FeeShowcase from "@/components/programme/FeeShowcase";
import {
  APPRENTICESHIP,
  formatNextCohortStart,
  GCPE,
  getNextCohortStartDate,
  PAID_PROGRAMME_NOTE,
} from "@/lib/programmes";

export const dynamic = "force-dynamic";

const pageLinks = [
  { href: "#fit", label: "Is this you" },
  { href: "#weeks", label: "The six weeks" },
  { href: "#work", label: "What you finish" },
  { href: "#cohorts", label: "Cohort 4" },
  { href: "#worth", label: "The fee" },
  { href: "#apply", label: "Apply" },
];

function followingStartLabel(): string {
  const next = getNextCohortStartDate();
  const after = new Date(next.getFullYear(), next.getMonth() + 1, 1);
  return after.toLocaleDateString("en-GB", { month: "long", year: "numeric" });
}

export async function generateMetadata(): Promise<Metadata> {
  const nextCohort = formatNextCohortStart("long");
  const description = `Private Equity Technical Bootcamp: six weeks for students and early-career candidates. A first model, a short industry note, and a yes or no on one company. Next start ${nextCohort}. Twenty seats.`;
  return {
    title: "Private Equity Technical Bootcamp",
    description,
    alternates: { canonical: "/apprenticeship" },
    openGraph: {
      title: "Private Equity Technical Bootcamp | Norland Academy",
      description,
      url: "/apprenticeship",
      type: "website",
    },
  };
}

export default function ApprenticeshipPage() {
  const nextCohort = formatNextCohortStart("long");
  const after = followingStartLabel();

  return (
    <div>
      <ProgrammeHero
        current="apprenticeship"
        kicker="Private Equity Technical Bootcamp"
        title="Six weeks. Your first buyout model."
        seats={APPRENTICESHIP.seats}
        snapshotLabel="Bootcamp cohort snapshot"
        applyHref={`${APPRENTICESHIP.applySlug}#application`}
        applyLabel="Apply for the Technical Bootcamp"
        detailHref="#weeks"
        detailLabel="Open the six weeks"
        titleSize="fit"
        paragraphs={[
          "This is cohort 4. For students, and for people in the first years of work. You build a model, write a short note on one industry, and give a yes or no on one company.",
          "Remote. Weekend sessions. Eight to ten hours a week. You do not need a finished model, a finance degree, or a banking internship.",
          `The next group starts ${nextCohort}. Twenty seats. If you miss it, the next start is ${after}. ${PAID_PROGRAMME_NOTE}`,
        ]}
      >
        <nav aria-label="On this page" className="mt-8 flex flex-wrap gap-x-5 gap-y-2 text-sm">
          {pageLinks.map((link) => (
            <a
              key={link.href}
              href={link.href}
              className="text-gray-600 hover:text-black underline-offset-4 hover:underline"
            >
              {link.label}
            </a>
          ))}
        </nav>
      </ProgrammeHero>

      <section id="fit" className="py-14 md:py-20 bg-black text-white border-b border-white/10 scroll-mt-24">
        <div className="container mx-auto px-4 sm:px-6 lg:px-8 max-w-5xl">
          <p className="text-xs font-semibold tracking-[0.2em] uppercase text-white/50 mb-3">Is this you</p>
          <h2 className="text-3xl sm:text-4xl font-heading font-bold text-white mb-4">You can start from here.</h2>
          <p className="text-base text-white/70 leading-relaxed max-w-3xl mb-10">
            Select the line that sounds like you.
          </p>
          <ApprenticeshipFit />
        </div>
      </section>

      <section id="weeks" className="py-16 md:py-20 bg-white border-b border-gray-200 scroll-mt-24">
        <div className="container mx-auto px-4 sm:px-6 lg:px-8 max-w-5xl">
          <p className="text-xs font-semibold tracking-[0.2em] uppercase text-gray-500 mb-3">The six weeks</p>
          <h2 className="text-3xl sm:text-4xl font-heading font-bold text-black mb-4">Open a week.</h2>
          <p className="text-base text-gray-700 leading-relaxed max-w-3xl mb-10">
            Six steps. Plain language. The same opening as the longer programme, without the jargon. The group starts
            together, and week 1 is the model the rest of the file sits on.
          </p>
          <ApprenticeshipWeeks />
        </div>
      </section>

      <section id="work" className="py-16 md:py-20 bg-gray-50 border-b border-gray-200 scroll-mt-24">
        <div className="container mx-auto px-4 sm:px-6 lg:px-8 max-w-5xl">
          <p className="text-xs font-semibold tracking-[0.2em] uppercase text-gray-500 mb-3">What you finish</p>
          <h2 className="text-3xl sm:text-4xl font-heading font-bold text-black mb-4">Three pieces of work.</h2>
          <p className="text-base text-gray-700 leading-relaxed max-w-3xl mb-10">
            Not a certificate on the wall. Work you can open and talk through.
          </p>
          <ApprenticeshipWork />
        </div>
      </section>

      <section id="cohorts" className="py-16 md:py-20 bg-white border-b border-gray-200 scroll-mt-24">
        <div className="container mx-auto px-4 sm:px-6 lg:px-8 max-w-5xl">
          <p className="text-xs font-semibold tracking-[0.2em] uppercase text-gray-500 mb-3">Cohort 4</p>
          <h2 className="text-3xl sm:text-4xl font-heading font-bold text-black mb-4">
            The first three cohorts have already run.
          </h2>
          <p className="text-base text-gray-700 leading-relaxed max-w-3xl mb-10">
            Campuses represented in the first three cohorts. Names of the people are withheld.
          </p>
          <ApprenticeshipCampuses />
          <h3 className="font-heading text-2xl font-semibold text-black mt-12 mb-6">From the earlier cohorts</h3>
          <ApprenticeshipReviews />
        </div>
      </section>

      <section id="worth" className="py-16 md:py-20 bg-gray-50 border-b border-gray-200 scroll-mt-24">
        <div className="container mx-auto px-4 sm:px-6 lg:px-8 max-w-5xl">
          <p className="text-xs font-semibold tracking-[0.2em] uppercase text-gray-500 mb-3">Before you pay</p>
          <h2 className="text-3xl sm:text-4xl font-heading font-bold text-black mb-4">See the work, then the fee.</h2>
          <p className="text-base text-gray-700 leading-relaxed max-w-3xl mb-10">
            You should know who reads the file, and what the money is for, before an offer arrives.
          </p>
          <div className="mb-10">
            <FeeShowcase highlight="apprenticeship" />
          </div>
          <ApprenticeshipWorth />
        </div>
      </section>

      <section className="py-16 md:py-20 bg-white border-b border-gray-200">
        <div className="container mx-auto px-4 sm:px-6 lg:px-8 max-w-5xl">
          <p className="text-xs font-semibold tracking-[0.2em] uppercase text-gray-500 mb-3">If you want longer</p>
          <h2 className="text-3xl sm:text-4xl font-heading font-bold text-black mb-4">
            Twelve weeks is a separate application.
          </h2>
          <p className="text-gray-700 leading-relaxed mb-6">
            {GCPE.shortName} continues past week 6: more modelling, and a memorandum you defend. Start here if you are
            new. Apply for {GCPE.shortName} only if you already want the longer desk.
          </p>
          <Link href={GCPE.slug} className="text-sm font-medium text-black underline underline-offset-4">
            Read {GCPE.shortName}
          </Link>
        </div>
      </section>

      <section id="apply" className="py-16 md:py-24 bg-black text-white scroll-mt-24">
        <div className="container mx-auto px-4 sm:px-6 lg:px-8 max-w-2xl text-center">
          <p className="text-xs font-semibold tracking-[0.2em] uppercase text-white/50 mb-4">Next start</p>
          <h2 className="font-heading text-3xl sm:text-5xl text-white mb-4">{nextCohort}. Twenty seats.</h2>
          <p className="text-white/80 leading-relaxed mb-3">
            The group starts together. If this start fills, or you wait, the next one is {after}.
          </p>
          <p className="text-white/70 leading-relaxed mb-8">
            You are not charged on this form. {PAID_PROGRAMME_NOTE} Applications are read one by one. Most are
            declined.
          </p>
          <Button size="lg" className="bg-white text-black hover:bg-gray-100 font-bold" asChild>
            <Link href={`${APPRENTICESHIP.applySlug}#application`}>
              Apply for the Technical Bootcamp
              <ArrowRight className="ml-2 h-4 w-4" />
            </Link>
          </Button>
        </div>
      </section>
      <ApprenticeshipApplyBar />
    </div>
  );
}
