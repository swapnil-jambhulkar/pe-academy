import type { Metadata } from "next";
import Link from "next/link";
import { ArrowRight, Check } from "lucide-react";
import { Button } from "@/components/ui/button";
import ApplyForm from "@/components/forms/ApplyForm";
import {
  ACADEMY_SHARED,
  formatNextCohortStart,
  APPRENTICESHIP,
  GCPE,
  PAID_PROGRAMME_NOTE,
  PGP,
} from "@/lib/programmes";
import type { ApplyProgramme } from "@/lib/schemas/apply";

export const dynamic = "force-dynamic";

function selectedTrack(value: string | undefined): ApplyProgramme {
  if (value === "pgp") return "PGP";
  if (value === "apprenticeship") return "Apprenticeship";
  return "GCPE";
}

function trackLabel(track: ApplyProgramme): string {
  if (track === "Apprenticeship") return APPRENTICESHIP.shortName;
  return track;
}

export async function generateMetadata(): Promise<Metadata> {
  const nextCohort = formatNextCohortStart("long");
  const description = `Apply to Norland Academy. The Private Equity Technical Bootcamp is the six-week foundation for students and early-career candidates. GCPE is twelve weeks. PGP is the full-cycle track. Next cohort ${nextCohort}.`;
  return {
    title: "Apply",
    description,
    alternates: { canonical: "/apply" },
    openGraph: {
      title: "Apply | Norland Academy",
      description,
      url: "/apply",
      type: "website",
    },
  };
}

const tracks = [
  {
    programme: APPRENTICESHIP,
    capacity: `${APPRENTICESHIP.seats} seats. Students and early-career candidates.`,
  },
  {
    programme: GCPE,
    capacity: `${GCPE.seats} seats. High-touch, partner-level feedback.`,
  },
  {
    programme: PGP,
    capacity: "Selective intake. Full-cycle deal ownership across the year.",
  },
] as const;

export default async function ApplyPage({
  searchParams,
}: {
  searchParams: Promise<{ track?: string }>;
}) {
  const params = await searchParams;
  const track = selectedTrack(params.track);
  const nextCohort = formatNextCohortStart("long");

  return (
    <div>
      <section className="pt-28 pb-12 bg-white border-b border-gray-200">
        <div className="container mx-auto px-4 sm:px-6 lg:px-8 max-w-3xl">
          <p className="text-xs font-semibold tracking-[0.2em] uppercase text-gray-500 mb-3">Admissions</p>
          <h1 className="text-3xl sm:text-4xl md:text-5xl font-heading font-bold text-black mb-5">
            Apply to Norland Academy
          </h1>
          <p className="text-base sm:text-lg text-gray-700 leading-relaxed mb-4">{ACADEMY_SHARED.intro}</p>
          <div className="flex flex-wrap gap-x-6 gap-y-2 text-sm text-gray-600">
            <span>Next cohort: {nextCohort}</span>
            <span className="hidden sm:inline text-gray-300">|</span>
            <span>{PAID_PROGRAMME_NOTE}</span>
          </div>
        </div>
      </section>

      <section className="py-12 md:py-16 bg-gray-50 border-b border-gray-200">
        <div className="container mx-auto px-4 sm:px-6 lg:px-8 max-w-5xl">
          <p className="text-xs font-semibold tracking-[0.2em] uppercase text-gray-500 mb-3">Choose your track</p>
          <h2 className="text-2xl sm:text-3xl font-heading font-bold text-black mb-8">Three pathways</h2>

          <div className="grid lg:grid-cols-3 gap-4 md:gap-6">
            {tracks.map(({ programme, capacity }) => (
              <article key={programme.id} className="border border-gray-200 bg-white p-6 md:p-8 h-full flex flex-col">
                <p className="text-xs font-semibold tracking-[0.16em] uppercase text-gray-500 mb-2">
                  {programme.shortName}
                </p>
                <h3 className="font-heading text-2xl font-bold text-black mb-1">{programme.name}</h3>
                <p className="text-sm font-medium text-black mb-5">{programme.formatLabel}</p>

                <dl className="space-y-4 text-sm leading-relaxed">
                  <div>
                    <dt className="text-[10px] font-semibold uppercase tracking-[0.14em] text-gray-500 mb-1">
                      Focus
                    </dt>
                    <dd className="text-gray-700">{programme.focus}</dd>
                  </div>
                  <div>
                    <dt className="text-[10px] font-semibold uppercase tracking-[0.14em] text-gray-500 mb-1">
                      Outcome
                    </dt>
                    <dd className="text-gray-700">{programme.outcome}</dd>
                  </div>
                  <div>
                    <dt className="text-[10px] font-semibold uppercase tracking-[0.14em] text-gray-500 mb-1">
                      Capacity
                    </dt>
                    <dd className="text-gray-700">{capacity}</dd>
                  </div>
                </dl>
                <div className="mt-auto pt-6 flex flex-wrap items-center gap-4">
                  <Button className="bg-black text-white hover:bg-gray-900" asChild>
                    <Link href={`${programme.applySlug}#application`}>
                      Apply for {programme.shortName}
                      <ArrowRight className="ml-2 h-4 w-4" />
                    </Link>
                  </Button>
                  <Link
                    href={programme.slug}
                    className="inline-flex items-center text-sm font-medium text-black underline-offset-4 hover:underline"
                  >
                    Read {programme.shortName}
                  </Link>
                </div>
              </article>
            ))}
          </div>
        </div>
      </section>

      <section className="py-12 md:py-16 bg-white border-b border-gray-200">
        <div className="container mx-auto px-4 sm:px-6 lg:px-8 max-w-3xl">
          <p className="text-xs font-semibold tracking-[0.2em] uppercase text-gray-500 mb-3">
            Across the programmes
          </p>
          <h2 className="text-2xl sm:text-3xl font-heading font-bold text-black mb-8">What you get</h2>
          <ul className="space-y-4">
            {ACADEMY_SHARED.outcomes.map((item) => (
              <li key={item.title} className="flex items-start gap-3">
                <Check className="h-4 w-4 shrink-0 mt-1 text-black" aria-hidden />
                <div>
                  <p className="font-heading text-lg font-semibold text-black">{item.title}</p>
                  <p className="text-sm text-gray-700 leading-relaxed mt-0.5">{item.body}</p>
                </div>
              </li>
            ))}
          </ul>
        </div>
      </section>

      <section id="application" className="py-12 md:py-16 bg-white scroll-mt-24">
        <div className="container mx-auto px-4 sm:px-6 lg:px-8 max-w-2xl">
          <p className="text-xs font-semibold tracking-[0.2em] uppercase text-gray-500 mb-3">Next step</p>
          <h2 className="font-heading text-2xl sm:text-4xl font-bold text-black mb-4">
            Apply for {trackLabel(track)}
          </h2>
          <p className="text-gray-700 leading-relaxed mb-3">
            One form. The programme you select is what we review. Next cohort starts {nextCohort}. Most applications
            are declined.
          </p>
          <p className="text-sm text-gray-500 mb-8">{PAID_PROGRAMME_NOTE}</p>
          <ApplyForm key={track} initialProgramme={track} />
        </div>
      </section>
    </div>
  );
}
