"use client";

import { useState, useEffect } from "react";
import { motion } from "framer-motion";
import { Button } from "@/components/ui/button";
import { Card, CardContent, CardDescription, CardHeader, CardTitle } from "@/components/ui/card";
import {
  Accordion,
  AccordionContent,
  AccordionItem,
  AccordionTrigger,
} from "@/components/ui/accordion";
import {
  Calendar,
  Clock,
  Check,
  ArrowRight,
  BookOpen,
  Briefcase,
  Target,
  GraduationCap,
} from "lucide-react";
import Link from "next/link";
import Image from "next/image";
import {
  formatNextCohortStart,
  GCPE,
  PAID_PROGRAMME_NOTE,
} from "@/lib/programmes";
import ProgrammeHero from "@/components/programme/ProgrammeHero";
import type { ReactNode } from "react";

// 12-Week GCPE Curriculum
const fullCurriculum = [
  {
    phase: "PHASE 1: FOUNDATIONS",
    weeks: "Weeks 1-3",
    color: "bg-gray-50 border-gray-300",
    icon: BookOpen,
    weeksDetail: [
      {
        week: "Week 1: Lower-Middle Market Buyout Architecture",
        sessions: [
          "Live Session 1: Welcome + Program Overview (90 min)",
          "Pre-work: Watch 'LBO Basics' video (30 min)",
          "Assignment: Analyze 1 public company for PE suitability",
          "Live Session 2: LBO Modeling Workshop Part 1 (120 min)",
        ],
      },
      {
        week: "Week 2: Forensic 3-Statement LBO Modeling",
        sessions: [
          "Pre-work: Build basic LBO model (template provided)",
          "Live Session 1: LBO Modeling Workshop Part 2 (120 min)",
          "Assignment: Complete full LBO model for given case",
          "Live Session 2: Model review + feedback (90 min)",
        ],
      },
      {
        week: "Week 3: Commercial Due Diligence & Cohort Analysis",
        sessions: [
          "Pre-work: Research one industry for PE opportunities",
          "Live Session 1: How to identify attractive sectors (90 min)",
          "Assignment: Write 3-page industry thesis",
          "Live Session 2: Industry thesis review + deal sourcing workshop (90 min)",
        ],
      },
    ],
  },
  {
    phase: "PHASE 2: REAL DEAL WORK",
    weeks: "Weeks 4-8",
    color: "bg-stone-50 border-stone-300",
    icon: Briefcase,
    weeksDetail: [
      {
        week: "Week 4: The Raw VDR Sprint",
        sessions: [
          "Assign students to 3-4 real opportunities from pipeline",
          "Form teams of 3-4 students per deal",
          "Live Session 1: Deal background + research kickoff",
          "Assignment: Initial screening memo (1-2 pages)",
        ],
      },
      {
        week: "Weeks 5-7: Active Due Diligence",
        sessions: [
          "Each team works on their assigned deal:",
          "Financial analysis",
          "Industry research",
          "Competitive positioning",
          "Management assessment",
          "Weekly check-ins (90 min each)",
          "Instructor provides feedback on your work",
          "You see instructor's analysis of the same deals",
        ],
      },
      {
        week: "Week 8: Investment Committee Presentations",
        sessions: [
          "Each team presents their deal recommendation",
          "30-min presentation + 15-min Q&A per team",
          "Instructor shares actual decision on each deal",
          "Lessons learned session",
        ],
      },
    ],
  },
  {
    phase: "PHASE 3: ADVANCED STRUCTURING",
    weeks: "Weeks 9-11",
    color: "bg-neutral-50 border-neutral-300",
    icon: Target,
    weeksDetail: [
      {
        week: "Week 9: Capital Layering & Debt Syndication",
        sessions: [
          "Live Session: Capital layering in sponsor-backed buyouts",
          "Assignment: Build debt stack cases across senior, mezzanine, and equity",
          "Workshop: Lender lens on covenant and risk transfer",
          "Case review: Debt syndication pathways in UK mid-market deals",
        ],
      },
      {
        week: "Week 10: The SPA & Locked-Box Mechanisms",
        sessions: [
          "Live Session: SPA architecture and risk allocation",
          "Workshop: Locked-box versus completion accounts in live processes",
          "Assignment: Mark up key SPA clauses from a sample draft",
          "Case debrief: Value leakage and purchase price adjustments",
        ],
      },
      {
        week: "Week 11: Value Creation & Post-Acquisition Integration",
        sessions: [
          "Live Session: Value creation planning from day 1 post-close",
          "Assignment: Build a 100-day integration and value creation plan",
          "Workshop: KPI architecture for portfolio company governance",
          "Case review: Operating model shifts after acquisition",
        ],
      },
    ],
  },
  {
    phase: "PHASE 4: CERTIFICATION",
    weeks: "Week 12",
    color: "bg-zinc-100 border-zinc-300",
    icon: GraduationCap,
    weeksDetail: [
      {
        week: "Week 12: Final Graduate Certificate Examination",
        sessions: [
          "Written examination on buyout mechanics and deal structuring",
          "Timed technical case under IC-style constraints",
          "Oral defense of investment recommendation",
          "GCPE award decision and performance briefing",
        ],
      },
    ],
  },
];

const gcpeProgram = {
  name: "12-Week GCPE",
  duration: "12 weeks",
  description:
    "Full Graduate Certificate track. Work on 4-5 deals, complete advanced structuring modules, and pass the final GCPE examination.",
  spots: "10 spots only",
  features: [
    "Work on 4-5 real deals end-to-end",
    "Full due diligence experience",
    "Watch IC committee decisions live",
    "See deal sourcing to close process",
    "Extended partner mentorship",
    "Mock interviews with real PE feedback",
    "Advanced structuring and transaction mechanics",
    "Direct access to Swapnil",
    "Final GCPE examination and certification outcome",
    "Lifetime community access",
  ],
  curriculum: fullCurriculum,
  paymentLink: "[RAZORPAY_LINK_COHORT_12WEEK]",
};

const TOTAL_SPOTS_GCPE = 10;

const pageLinks = [
  { href: "#programme", label: "Programme" },
  { href: "#curriculum", label: "Curriculum" },
  { href: "#charter", label: "Charter" },
  { href: "#admissions", label: "Admissions" },
  { href: "#faq", label: "Questions" },
  { href: "#apply", label: "Apply" },
];

const formatFacts = [
  { label: "Duration", value: "Twelve weeks" },
  { label: "Seats", value: "Ten" },
  { label: "Hours / week", value: "8 to 10" },
  { label: "Tuition", value: "By location" },
];

export function GcpeContent({ fees }: { fees: ReactNode }) {
  const [cohortStartDisplay, setCohortStartDisplay] = useState(() => formatNextCohortStart("long"));

  useEffect(() => {
    const updateAll = () => {
      setCohortStartDisplay(formatNextCohortStart("long"));
    };

    updateAll();
    const interval = setInterval(updateAll, 1000 * 60 * 60);
    return () => clearInterval(interval);
  }, []);

  return (
    <div>
      {/* Hero Section - Program Availability */}
      <ProgrammeHero
        current="gcpe"
        kicker="GCPE"
        title="Graduate Certificate in Private Equity"
        titleSize="long"
        seats={TOTAL_SPOTS_GCPE}
        snapshotLabel="GCPE Cohort Snapshot"
        applyHref={`${GCPE.applySlug}#application`}
        applyLabel="Apply for GCPE"
        detailHref="#curriculum"
        detailLabel="View curriculum"
        paragraphs={[
          "Twelve weeks. Forensic modelling, commercial diligence, and a memorandum you defend.",
          "For candidates who want the longer desk after the foundation, or who already have the basics. Ten seats.",
          `Next cohort ${cohortStartDisplay}. Applications are read one by one. ${PAID_PROGRAMME_NOTE}`,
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

      <section className="py-14 md:py-20 bg-black text-white border-b border-white/10 scroll-mt-24" id="programme">
        <div className="container mx-auto px-4 sm:px-6 lg:px-8 max-w-5xl">
          <p className="text-xs font-semibold tracking-[0.2em] uppercase text-white/50 mb-3">Programme</p>
          <h2 className="text-3xl sm:text-4xl font-heading font-bold text-white mb-3">Twelve weeks on the desk</h2>
          <p className="text-base text-white/70 leading-relaxed max-w-3xl mb-8">{gcpeProgram.description}</p>

          <div className="grid grid-cols-2 lg:grid-cols-4 gap-3">
            {formatFacts.map((item) => (
              <div key={item.label} className="border border-white/30 px-4 py-3 sm:px-5 sm:py-4" style={{ backgroundColor: "#141414" }}>
                <p className="text-[10px] uppercase tracking-[0.14em] font-semibold mb-1" style={{ color: "#a3a3a3" }}>
                  {item.label}
                </p>
                <p className="text-sm font-medium leading-snug" style={{ color: "#ffffff" }}>
                  {item.value}
                </p>
              </div>
            ))}
          </div>

          <div className="mt-8 bg-white text-black p-5 sm:p-6">
            <p className="text-xs font-semibold tracking-[0.2em] uppercase text-gray-500 mb-4">Fees</p>
            {fees}
          </div>

          <ul className="mt-6 grid sm:grid-cols-2 gap-x-8 gap-y-2">
            {gcpeProgram.features.map((feature) => (
              <li key={feature} className="flex items-start gap-2 text-sm leading-snug" style={{ color: "#ffffff" }}>
                <Check className="h-3.5 w-3.5 flex-shrink-0 mt-0.5" aria-hidden />
                <span>{feature}</span>
              </li>
            ))}
          </ul>
        </div>
      </section>

      {/* Curriculum */}
      <section id="curriculum" className="py-14 md:py-20 bg-gray-50 border-b border-gray-200 scroll-mt-24">
        <div className="container mx-auto px-4 sm:px-6 lg:px-8 max-w-5xl">
          <p className="text-xs font-semibold tracking-[0.2em] uppercase text-gray-500 mb-3">Curriculum</p>
          <h2 className="text-3xl sm:text-4xl font-heading font-bold text-black mb-3">
            Foundations, the file, the structure, the exam
          </h2>
          <p className="text-base text-gray-700 leading-relaxed max-w-3xl mb-8">
            Four phases. Open a week for the sessions and the work you hand in.
          </p>

          <div className="space-y-6">
            {gcpeProgram.curriculum.map((phase, phaseIndex) => {
              const PhaseIcon = phase.icon;
              return (
                <motion.div
                  key={phaseIndex}
                  initial={{ opacity: 0, y: 20 }}
                  whileInView={{ opacity: 1, y: 0 }}
                  viewport={{ once: true }}
                  transition={{ duration: 0.6, delay: phaseIndex * 0.1 }}
                >
                  <Card className={`border-2 ${phase.color}`}>
                    <CardHeader className="p-5">
                      <div className="flex items-center gap-3 mb-2">
                        <PhaseIcon className="h-5 w-5 text-black" />
                        <div>
                          <CardTitle className="text-lg font-semibold text-black">{phase.phase}</CardTitle>
                          <CardDescription className="text-sm text-gray-600">{phase.weeks}</CardDescription>
                        </div>
                      </div>
                    </CardHeader>
                    <CardContent className="p-5 pt-3">
                      <Accordion type="single" collapsible className="w-full">
                        {phase.weeksDetail.map((weekDetail, weekIndex) => (
                          <AccordionItem key={weekIndex} value={`phase-${phaseIndex}-week-${weekIndex}`}>
                            <AccordionTrigger className="text-sm py-3 w-full text-black hover:text-gray-700">
                              <div className="flex items-center gap-2 w-full">
                                <Calendar className="h-4 w-4 shrink-0 text-gray-600" />
                                <span className="font-semibold truncate">{weekDetail.week}</span>
                              </div>
                            </AccordionTrigger>
                            <AccordionContent>
                              <ul className="space-y-2 mt-3">
                                {weekDetail.sessions.map((session, sessionIndex) => (
                                  <li
                                    key={sessionIndex}
                                    className="flex items-start gap-2 text-sm text-gray-700"
                                  >
                                    <Clock className="h-4 w-4 flex-shrink-0 mt-0.5 text-gray-500" />
                                    <span>{session}</span>
                                  </li>
                                ))}
                              </ul>
                            </AccordionContent>
                          </AccordionItem>
                        ))}
                      </Accordion>
                    </CardContent>
                  </Card>
                </motion.div>
              );
            })}
          </div>
        </div>
      </section>

      {/* Graduate Charter Certificate */}
      <section className="py-14 md:py-20 bg-white border-b border-gray-200 scroll-mt-24" id="charter">
        <div className="container mx-auto px-4 sm:px-6 lg:px-8 max-w-5xl">
          <p className="text-xs font-semibold tracking-[0.2em] uppercase text-gray-500 mb-3">Credential</p>
          <h2 className="text-3xl sm:text-4xl font-heading font-bold text-black mb-3">The GCPE Graduate Charter</h2>
          <p className="text-base text-gray-700 leading-relaxed max-w-3xl mb-8">
            Completing the twelve-week programme and the examination confers the Graduate Certificate in Private
            Equity. The charter below is the credential awarded to successful candidates.
          </p>

          <div>
            <div className="relative w-full overflow-hidden border border-gray-200 bg-gray-50">
              <Image
                src="/images/gcpe-graduate-charter.jpg"
                alt="GCPE Graduate Charter certificate sample from Norland Academy"
                width={1920}
                height={1080}
                className="w-full h-auto"
                sizes="(max-width: 1024px) 100vw, 1024px"
                priority={false}
              />
            </div>
            <p className="text-xs text-gray-500 mt-4">
              Sample Graduate Charter. Candidate name and certificate number are issued on successful completion.
            </p>
          </div>
        </div>
      </section>

      <section className="py-14 md:py-20 bg-gray-50 border-b border-gray-200 scroll-mt-24" id="admissions">
        <div className="container mx-auto px-4 sm:px-6 lg:px-8 max-w-5xl">
          <div className="mb-6 flex flex-wrap items-end justify-between gap-4">
            <div>
              <p className="text-xs font-semibold tracking-[0.2em] uppercase text-gray-500 mb-3">Admissions</p>
              <h2 className="text-3xl sm:text-4xl font-heading font-bold text-black mb-3">How applications move</h2>
              <p className="text-base text-gray-700 leading-relaxed max-w-3xl">
                Ten seats. Submit the file, complete a short screening task, then a fit conversation. Most
                applications are declined. A decision usually takes five to seven days.
              </p>
            </div>
            <Button className="bg-black text-white hover:bg-gray-900" asChild>
              <Link href={`${GCPE.applySlug}#application`}>
                Apply for GCPE
                <ArrowRight className="ml-2 h-4 w-4" />
              </Link>
            </Button>
          </div>
          <ol className="grid gap-px overflow-hidden border border-gray-200 bg-gray-200 md:grid-cols-3">
            {[
              { step: "01", title: "Application", body: "Profile and a cover letter." },
              { step: "02", title: "Assignment", body: "A short deal screening task." },
              { step: "03", title: "Fit conversation", body: "A call with Swapnil before any offer." },
            ].map((item) => (
              <li key={item.step} className="bg-white px-4 py-4 sm:px-5 sm:py-5">
                <p className="text-[10px] font-semibold uppercase tracking-[0.14em] text-gray-500">{item.step}</p>
                <p className="mt-2 font-heading text-lg font-semibold text-black">{item.title}</p>
                <p className="mt-1.5 text-sm leading-snug text-gray-700">{item.body}</p>
              </li>
            ))}
          </ol>
        </div>
      </section>

      <section id="faq" className="py-14 md:py-20 bg-white border-b border-gray-200 scroll-mt-24">
        <div className="container mx-auto px-4 sm:px-6 lg:px-8 max-w-5xl">
          <p className="text-xs font-semibold tracking-[0.2em] uppercase text-gray-500 mb-3">Questions</p>
          <h2 className="text-3xl sm:text-4xl font-heading font-bold text-black mb-3">Before you apply</h2>
          <p className="text-base text-gray-700 leading-relaxed max-w-3xl mb-8">
            Admissions, time, and what the twelve weeks ask of you.
          </p>
          <Accordion type="single" collapsible className="w-full border-t border-gray-200">
              {[
                {
                  question: "What is the admissions process?",
                  answer:
                    "Our admissions process has three steps: (1) Submit your application with profile and cover letter, (2) Complete a brief deal screening assignment to demonstrate your analytical thinking, and (3) Have a final fit conversation with Swapnil, our PE Partner and programme instructor. The typical timeline is 5-7 days from application to decision.",
                },
                {
                  question: "Do I need prior finance experience?",
                  answer:
                    "Students and early-career candidates start with the Private Equity Technical Bootcamp, six weeks. GCPE is the twelve-week technical sprint. Basic Excel is enough to begin the Bootcamp. You do not need an investment banking seat.",
                },
                {
                  question: "Are the programmes free?",
                  answer:
                    "No. The Technical Bootcamp, GCPE, and PGP are paid programmes. The Day One Simulator is free. The fee shown follows your location. Where no fee is shown, tuition is confirmed at offer after your application is reviewed.",
                },
                {
                  question: "How does admissions work?",
                  answer:
                    "The Technical Bootcamp, GCPE, and PGP are paid, application-based cohorts. Submit your application. Offers are issued selectively after review. Contact admissions for programme documentation if your employer requires it.",
                },
                {
                  question: "What if I miss a live session?",
                  answer:
                    "All live sessions are recorded and available for replay. You'll have lifetime access to all session recordings, so you can catch up at your own pace.",
                },
                {
                  question: "What's the time commitment per week?",
                  answer:
                    "The Technical Bootcamp is eight to ten hours a week for six weeks. GCPE is eight to ten hours a week for twelve weeks, including live sessions and the work between them.",
                },
                {
                  question: "What's your refund policy?",
                  answer:
                    "Enrolment is confirmed after offer acceptance. Cohort places are limited and allocated per participant. Please ensure you can commit before applying.",
                },
                {
                  question: "Do you guarantee job placement?",
                  answer:
                    "We do not guarantee placement. We guarantee real deal experience that IB analysts have. You walk away with actual deal work in your portfolio, not textbook case studies. Alumni outcomes are confirmed case by case with admissions.",
                },
                {
                  question: "What is the difference between the Technical Bootcamp, GCPE, and PGP?",
                  answer:
                    "The Technical Bootcamp is six weeks, for students and early-career candidates: a first model, a sector note, and one file you present. GCPE is the twelve-week technical sprint. PGP is the longer track for people who already execute deals.",
                },
                {
                  question: "Can I join from outside the UK?",
                  answer:
                    "Yes! Our programmes are open to professionals globally. Live sessions are scheduled to accommodate UK, Europe, and US time zones, and all materials are delivered digitally.",
                },
                {
                  question: "How many cohorts per year?",
                  answer:
                    "We run 2-3 cohorts per year, roughly every 3-4 months. The next cohort starts in " + cohortStartDisplay + ". Spots are limited to 10 per cohort to ensure quality mentorship.",
                },
                {
                  question: "Why is the GCPE cohort limited to 10 spots?",
                  answer:
                    "The Graduate Certificate includes extended 1-on-1 mentorship time and priority feedback from the Partner. We limit each cohort to 10 spots to ensure each participant gets the attention they need.",
                },
                {
                  question: "What happens after I complete GCPE?",
                  answer:
                    "You retain lifetime alumni community access, materials, and recordings. Many participants progress to PGP or use their portfolio in interview processes.",
                },
              ].map((faq, index) => (
                <AccordionItem key={index} value={`item-${index}`}>
                  <AccordionTrigger className="text-left font-semibold text-sm">
                    {faq.question}
                  </AccordionTrigger>
                  <AccordionContent className="text-gray-600">
                    {faq.answer}
                  </AccordionContent>
                </AccordionItem>
              ))}
            </Accordion>
        </div>
      </section>

      <section className="py-14 md:py-20 bg-black text-white scroll-mt-24" id="apply">
        <div className="container mx-auto px-4 sm:px-6 lg:px-8 max-w-3xl text-center">
          <p className="text-xs font-semibold tracking-[0.2em] uppercase text-white/50 mb-3">Next step</p>
          <h2 className="font-heading font-bold text-white text-2xl sm:text-4xl mb-4">
            Apply for the current GCPE cohort
          </h2>
          <p className="text-white/75 mb-8 max-w-2xl mx-auto leading-relaxed">
            Ten seats. Next start {cohortStartDisplay}. You are not charged on this form. {PAID_PROGRAMME_NOTE}
          </p>
          <Button className="bg-white text-black hover:bg-gray-100" asChild>
            <Link href={`${GCPE.applySlug}#application`}>
              Apply for GCPE
              <ArrowRight className="ml-2 h-4 w-4" />
            </Link>
          </Button>
        </div>
      </section>
    </div>
  );
}
