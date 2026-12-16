"use client";

import { useEffect, useState, type ReactNode } from "react";
import Link from "next/link";
import { ArrowRight } from "lucide-react";
import { Button } from "@/components/ui/button";
import { APPRENTICESHIP, formatNextCohortStart, GCPE, PGP } from "@/lib/programmes";
import { cohortDaysRemaining, cohortSeatsFilled } from "@/lib/cohort-snapshot";

type ProgrammeId = "apprenticeship" | "gcpe" | "pgp";

const others: Record<ProgrammeId, { href: string; label: string }[]> = {
  apprenticeship: [
    { href: GCPE.slug, label: "GCPE, twelve weeks" },
    { href: PGP.slug, label: "PGP, forty-eight weeks" },
  ],
  gcpe: [
    { href: APPRENTICESHIP.slug, label: "Technical Bootcamp, six weeks" },
    { href: PGP.slug, label: "PGP, forty-eight weeks" },
  ],
  pgp: [
    { href: APPRENTICESHIP.slug, label: "Technical Bootcamp, six weeks" },
    { href: GCPE.slug, label: "GCPE, twelve weeks" },
  ],
};

type ProgrammeHeroProps = {
  current: ProgrammeId;
  kicker: string;
  title: string;
  paragraphs: string[];
  seats: number;
  snapshotLabel: string;
  applyHref: string;
  applyLabel: string;
  detailHref: string;
  detailLabel: string;
  /** Long names step down so the hero block stays the same size as PGP. */
  titleSize?: "display" | "fit" | "long";
  children?: ReactNode;
};

function SnapshotRow({ label, value }: { label: string; value: string }) {
  return (
    <div className="flex justify-between text-sm border-b border-gray-200 pb-2">
      <span className="text-gray-500">{label}</span>
      <span className="font-semibold text-black tabular-nums">{value}</span>
    </div>
  );
}

export default function ProgrammeHero({
  current,
  kicker,
  title,
  paragraphs,
  seats,
  snapshotLabel,
  applyHref,
  applyLabel,
  detailHref,
  detailLabel,
  titleSize = "display",
  children,
}: ProgrammeHeroProps) {
  const [daysRemaining, setDaysRemaining] = useState(() => cohortDaysRemaining());
  const [filled, setFilled] = useState(() => cohortSeatsFilled(seats));
  const [nextStart, setNextStart] = useState(() => formatNextCohortStart("short"));

  useEffect(() => {
    const update = () => {
      setDaysRemaining(cohortDaysRemaining());
      setFilled(cohortSeatsFilled(seats));
      setNextStart(formatNextCohortStart("short"));
    };
    update();
    const interval = setInterval(update, 1000 * 60 * 60);
    return () => clearInterval(interval);
  }, [seats]);

  const remaining = Math.max(seats - filled, 0);
  const fill = `${Math.round((filled / seats) * 100)}%`;

  return (
    <section className="flex items-start pt-28 pb-20 bg-white text-black border-b border-gray-200">
      <div className="container mx-auto px-4 sm:px-6 lg:px-8 max-w-5xl">
        <div className="grid lg:grid-cols-[1.2fr_0.8fr] gap-12 items-start">
          <div>
            <p className="text-xs tracking-[0.2em] uppercase text-black font-semibold mb-4">{kicker}</p>
            <h1
              className={
                titleSize === "long"
                  ? "font-heading text-4xl sm:text-5xl lg:text-5xl leading-[1.05] mb-6 text-black text-balance"
                  : titleSize === "fit"
                    ? "font-heading text-4xl sm:text-5xl lg:text-6xl leading-[1.05] mb-6 text-black text-balance"
                    : "font-heading text-5xl md:text-6xl lg:text-7xl leading-[1.02] mb-6 text-black text-balance"
              }
            >
              {title}
            </h1>
            {paragraphs.map((paragraph) => (
              <p key={paragraph} className="text-base text-gray-800 leading-relaxed mb-4 max-w-3xl">
                {paragraph}
              </p>
            ))}
            <div className="mt-6 flex flex-col sm:flex-row flex-wrap gap-3">
              {others[current].map((item) => (
                <Button
                  key={item.href}
                  variant="outline"
                  className="border-black text-black hover:bg-gray-100 hover:text-black"
                  asChild
                >
                  <Link href={item.href}>
                    {item.label}
                    <ArrowRight className="ml-2 h-4 w-4" />
                  </Link>
                </Button>
              ))}
            </div>
            {children}
          </div>

          <div className="lg:justify-self-end lg:w-full lg:max-w-md lg:border-l lg:border-gray-300 lg:pl-8">
            <p className="text-xs tracking-[0.18em] uppercase text-gray-500 mb-4">{snapshotLabel}</p>
            <div className="space-y-3 py-1">
              <SnapshotRow label="Early Enrollment" value="Active" />
              <SnapshotRow label="Days Remaining" value={String(daysRemaining)} />
              <SnapshotRow label="Cohort Capacity" value={`${filled}/${seats}`} />
              <SnapshotRow label="Spots Remaining" value={String(remaining)} />
              <SnapshotRow label="Next Start" value={nextStart} />
            </div>
            <div className="w-full bg-gray-200 rounded-full h-2 mt-5 mb-4">
              <div className="bg-black h-2 rounded-full transition-[width] duration-700" style={{ width: fill }} />
            </div>
            <Button size="lg" className="w-full bg-black text-white hover:bg-gray-900 font-bold" asChild>
              <Link href={applyHref}>
                {applyLabel}
                <ArrowRight className="ml-2 h-5 w-5" />
              </Link>
            </Button>
            <Button
              variant="outline"
              size="lg"
              className="w-full mt-3 border-black text-black hover:bg-gray-100 hover:text-black"
              asChild
            >
              <a href={detailHref}>{detailLabel}</a>
            </Button>
          </div>
        </div>
      </div>
    </section>
  );
}
