import type { Metadata } from "next";
import Link from "next/link";
import { ArrowRight, Check } from "lucide-react";
import { Button } from "@/components/ui/button";
import {
  Accordion,
  AccordionContent,
  AccordionItem,
  AccordionTrigger,
} from "@/components/ui/accordion";
import MasterclassPlayer from "@/components/masterclass/MasterclassPlayer";
import {
  MASTERCLASS,
  MASTERCLASS_FAQ,
  MASTERCLASS_PARTS,
  MASTERCLASS_PILLARS,
  MASTERCLASS_RESOURCES,
} from "@/lib/masterclass";
import { GCPE, PGP, SIMULATOR } from "@/lib/programmes";

export const metadata: Metadata = {
  title: "PE Masterclass",
  description:
    "Free six-hour private equity masterclass. Networking, behaviourals, and technicals, then a thirty-day action plan. Follow with the Day One Simulator, GCPE, or PGP.",
  alternates: { canonical: MASTERCLASS.slug },
  openGraph: {
    title: "PE Masterclass | Norland Academy",
    description: MASTERCLASS.tagline,
    url: MASTERCLASS.slug,
    type: "website",
  },
};

function CourseJsonLd() {
  const payload = {
    "@context": "https://schema.org",
    "@type": "Course",
    name: MASTERCLASS.name,
    description: MASTERCLASS.body,
    url: `https://norlandacademy.com${MASTERCLASS.slug}`,
    timeRequired: MASTERCLASS.durationIso,
    isAccessibleForFree: true,
    provider: {
      "@type": "Organization",
      name: "Norland Academy",
      url: "https://norlandacademy.com",
    },
    offers: {
      "@type": "Offer",
      price: "0",
      priceCurrency: "GBP",
      availability: "https://schema.org/InStock",
    },
  };

  return (
    <script
      type="application/ld+json"
      dangerouslySetInnerHTML={{ __html: JSON.stringify(payload) }}
    />
  );
}

export default function MasterclassPage() {
  return (
    <div>
      <CourseJsonLd />

      <section className="pt-28 pb-14 bg-white text-black border-b border-gray-200">
        <div className="container mx-auto px-4 sm:px-6 lg:px-8 max-w-6xl">
          <p className="text-xs font-semibold tracking-[0.2em] uppercase text-gray-500 mb-3">
            {MASTERCLASS.shortName}
          </p>
          <h1 className="font-heading text-4xl sm:text-5xl md:text-6xl leading-[1.05] mb-5 max-w-4xl">
            The full private equity course. Free. {MASTERCLASS.durationLabel}.
          </h1>
          <p className="text-base sm:text-lg text-gray-800 leading-relaxed mb-3 max-w-2xl">{MASTERCLASS.tagline}</p>
          <p className="text-sm text-gray-600 mb-8 max-w-2xl">{MASTERCLASS.body}</p>
          <div className="flex flex-wrap gap-3">
            <Button className="bg-black text-white hover:bg-gray-900" asChild>
              <a href="#watch">
                Start the course
                <ArrowRight className="ml-2 h-4 w-4" />
              </a>
            </Button>
            <Button variant="outline" className="border-black text-black hover:bg-gray-100" asChild>
              <Link href={SIMULATOR.slug}>Then sit the Simulator</Link>
            </Button>
          </div>
        </div>
      </section>

      <section className="py-10 md:py-12 bg-gray-50 border-b border-gray-200">
        <div className="container mx-auto px-4 sm:px-6 lg:px-8 max-w-6xl">
          <p className="text-xs font-semibold tracking-[0.2em] uppercase text-gray-500 mb-6">Three components</p>
          <div className="grid md:grid-cols-3 gap-px bg-gray-200 border border-gray-200">
            {MASTERCLASS_PILLARS.map((pillar) => (
              <article key={pillar.title} className="bg-white p-6">
                <h2 className="font-heading text-xl font-bold text-black mb-2">{pillar.title}</h2>
                <p className="text-sm text-gray-700 leading-relaxed">{pillar.body}</p>
              </article>
            ))}
          </div>
        </div>
      </section>

      <section id="watch" className="py-14 md:py-20 bg-white border-b border-gray-200 scroll-mt-24">
        <div className="container mx-auto px-4 sm:px-6 lg:px-8 max-w-6xl">
          <p className="text-xs font-semibold tracking-[0.2em] uppercase text-gray-500 mb-3">The lecture</p>
          <h2 className="text-3xl sm:text-4xl font-heading font-bold text-black mb-3">
            Networking. Behaviourals. Technicals.
          </h2>
          <p className="text-sm text-gray-600 mb-10 max-w-2xl">
            One six-hour lecture with chapter timestamps. Two parts on networking, one on behaviourals, three on
            technicals, then the action plan. Open a chapter and work it in order.
          </p>
          <MasterclassPlayer />
        </div>
      </section>

      <section className="py-14 md:py-20 bg-gray-50 border-b border-gray-200" id="outline">
        <div className="container mx-auto px-4 sm:px-6 lg:px-8 max-w-6xl">
          <p className="text-xs font-semibold tracking-[0.2em] uppercase text-gray-500 mb-3">Run of show</p>
          <h2 className="text-3xl sm:text-4xl font-heading font-bold text-black mb-8">Full outline</h2>
          <div className="space-y-4">
            {MASTERCLASS_PARTS.map((part) => (
              <article key={part.id} className="border border-gray-200 bg-white p-5 sm:p-6">
                <div className="flex flex-wrap items-baseline justify-between gap-2 mb-2">
                  <h3 className="text-xl font-heading font-bold text-black">
                    {part.part}. {part.title}
                  </h3>
                  <span className="font-mono text-xs text-gray-500 tabular-nums">{part.durationLabel}</span>
                </div>
                <p className="text-sm text-gray-500 mb-4">{part.analog}</p>
                <ol className="space-y-2">
                  {part.lessons.map((lesson) => (
                    <li key={lesson.id} className="flex gap-3 text-sm text-gray-800">
                      <span className="font-mono text-xs text-gray-400 tabular-nums w-16 shrink-0 pt-0.5">
                        {lesson.startLabel}
                      </span>
                      <span>
                        <span className="font-medium text-black">{lesson.title}</span>
                        <span className="text-gray-500"> · {lesson.durationLabel}. {lesson.summary}</span>
                      </span>
                    </li>
                  ))}
                </ol>
              </article>
            ))}
          </div>
        </div>
      </section>

      <section className="py-14 md:py-20 bg-white border-b border-gray-200" id="pack">
        <div className="container mx-auto px-4 sm:px-6 lg:px-8 max-w-6xl">
          <p className="text-xs font-semibold tracking-[0.2em] uppercase text-gray-500 mb-3">Resource pack</p>
          <h2 className="text-3xl sm:text-4xl font-heading font-bold text-black mb-8">
            Four artefacts you should leave with
          </h2>
          <div className="grid sm:grid-cols-2 gap-4">
            {MASTERCLASS_RESOURCES.map((item) => (
              <article key={item.title} className="border border-gray-200 p-6">
                <h3 className="font-heading text-lg font-bold text-black mb-2">{item.title}</h3>
                <p className="text-sm text-gray-700 leading-relaxed">{item.body}</p>
              </article>
            ))}
          </div>
        </div>
      </section>

      <section className="py-14 md:py-20 bg-gray-50 border-b border-gray-200">
        <div className="container mx-auto px-4 sm:px-6 lg:px-8 max-w-3xl">
          <p className="text-xs font-semibold tracking-[0.2em] uppercase text-gray-500 mb-3">Questions</p>
          <h2 className="text-3xl sm:text-4xl font-heading font-bold text-black mb-8">FAQ</h2>
          <Accordion type="single" collapsible className="w-full bg-white border border-gray-200 px-4">
            {MASTERCLASS_FAQ.map((item, index) => (
              <AccordionItem key={item.question} value={`faq-${index}`}>
                <AccordionTrigger className="text-left text-sm font-semibold">{item.question}</AccordionTrigger>
                <AccordionContent className="text-gray-600">{item.answer}</AccordionContent>
              </AccordionItem>
            ))}
          </Accordion>
        </div>
      </section>

      <section className="py-14 md:py-20 bg-black text-white">
        <div className="container mx-auto px-4 sm:px-6 lg:px-8 max-w-3xl">
          <p className="text-xs font-semibold tracking-[0.2em] uppercase text-white/50 mb-3">After the lecture</p>
          <h2 className="font-heading font-bold text-white text-2xl sm:text-4xl mb-4">
            Do the work. Then apply only if you want the desk.
          </h2>
          <ul className="space-y-3 mb-8 text-white/80 text-sm">
            <li className="flex gap-2">
              <Check className="h-4 w-4 shrink-0 mt-0.5" aria-hidden />
              Sit the {SIMULATOR.name}. Timed judgment, not a quiz.
            </li>
            <li className="flex gap-2">
              <Check className="h-4 w-4 shrink-0 mt-0.5" aria-hidden />
              {GCPE.shortName}: twelve-week sprint. {PGP.shortName}: forty-eight-week full-cycle track. Both are live
              files with a committee that votes.
            </li>
          </ul>
          <div className="flex flex-wrap gap-3">
            <Button className="bg-white text-black hover:bg-gray-100" asChild>
              <Link href={SIMULATOR.slug}>
                Open the Simulator
                <ArrowRight className="ml-2 h-4 w-4" />
              </Link>
            </Button>
            <Button
              variant="outline"
              className="border-white text-white hover:bg-white hover:text-black bg-transparent"
              asChild
            >
              <Link href="/apply">Apply for a seat</Link>
            </Button>
          </div>
        </div>
      </section>
    </div>
  );
}
