"use client";

import { useState } from "react";
import Link from "next/link";
import { ArrowRight } from "lucide-react";
import { Button } from "@/components/ui/button";
import { APPRENTICESHIP, GCPE, PGP } from "@/lib/programmes";
import { cn } from "@/lib/utils";

const steps = [
  {
    id: "apprenticeship",
    weeks: APPRENTICESHIP.weeks,
    name: APPRENTICESHIP.name,
    place: "The start",
    who: "Students and early-career candidates.",
    work: "What private equity is, a first LBO, a short sector note, and one file you present.",
    facts: "Eight to ten hours a week. Twenty seats. Remote, on weekends.",
    note: "A finished model is not required. An investment banking seat is not required.",
    href: APPRENTICESHIP.slug,
    apply: `${APPRENTICESHIP.applySlug}#application`,
    read: "Read the Apprenticeship",
    applyLabel: "Apply for the Apprenticeship",
  },
  {
    id: "gcpe",
    weeks: GCPE.weeks,
    name: GCPE.shortName,
    place: "The technical sprint",
    who: "After the foundation, or if you already want the longer desk.",
    work: "Forensic modelling, diligence, and a memorandum you defend.",
    facts: "Eight to ten hours a week. Ten seats.",
    note: "This sits after the six-week Apprenticeship.",
    href: GCPE.slug,
    apply: `${GCPE.applySlug}#application`,
    read: "Read GCPE",
    applyLabel: "Apply for GCPE",
  },
  {
    id: "pgp",
    weeks: PGP.weeks,
    name: "PGP",
    place: "The full cycle",
    who: "People who already execute deals and can build an LBO unaided.",
    work: "Source a proprietary acquisition, structure it, and defend it to a voting committee.",
    facts: "Ten to twelve hours a week. Five seats.",
    note: "This is not where a student starts.",
    href: PGP.slug,
    apply: `${PGP.applySlug}#application`,
    read: "Read the PGP",
    applyLabel: "Apply for PGP",
  },
] as const;

type StepId = (typeof steps)[number]["id"];

const stepIndex = (id: StepId) => steps.findIndex((step) => step.id === id);

export function ProgrammeSteps({ current }: { current?: StepId }) {
  return (
    <ol className="grid grid-cols-3 gap-2 sm:gap-3 list-none p-0 m-0">
      {steps.map((step, index) => {
        const here = current === step.id;
        return (
          <li key={step.id}>
            <Link
              href={step.href}
              aria-current={here ? "page" : undefined}
              className={cn(
                "block border px-2 py-3 sm:px-4 sm:py-4 text-center transition-colors",
                here
                  ? "border-black bg-black text-white"
                  : "border-gray-200 bg-white text-black hover:border-black"
              )}
            >
              <p className="font-heading text-2xl sm:text-3xl tabular-nums leading-none">{step.weeks}</p>
              <p
                className={cn(
                  "mt-1 text-[10px] sm:text-xs uppercase tracking-[0.14em]",
                  here ? "text-white/70" : "text-gray-500"
                )}
              >
                weeks
              </p>
              <p className="mt-2 text-xs sm:text-sm font-medium leading-snug">{step.place}</p>
              {here ? (
                <p className="mt-1 text-[10px] uppercase tracking-[0.14em] text-white/70">You are here</p>
              ) : (
                <p className="mt-1 text-[10px] uppercase tracking-[0.14em] text-gray-400">
                  {String(index + 1).padStart(2, "0")}
                </p>
              )}
              <span className="sr-only">
                {step.name}. Step {index + 1} of 3.
              </span>
            </Link>
          </li>
        );
      })}
    </ol>
  );
}

function ProgrammeDetail({ step, index }: { step: (typeof steps)[number]; index: number }) {
  return (
    <div aria-live="polite" className="mt-5 border border-black bg-white p-5 sm:p-6">
      <p className="text-[10px] font-semibold uppercase tracking-[0.16em] text-gray-500 mb-2">
        {String(index + 1).padStart(2, "0")} of 03 · {step.place}
      </p>
      <h2 className="font-heading text-2xl sm:text-3xl font-semibold text-black mb-3">{step.name}</h2>
      <p className="text-sm sm:text-base text-gray-800 leading-relaxed mb-2">{step.who}</p>
      <p className="text-sm text-gray-700 leading-relaxed mb-3">{step.work}</p>
      <p className="text-sm text-gray-600 leading-relaxed">{step.facts}</p>
      <p className="text-sm text-gray-600 leading-relaxed mt-1">{step.note}</p>
      <div className="mt-5 flex flex-wrap gap-3">
        <Button className="bg-black text-white hover:bg-gray-900" asChild>
          <Link href={step.apply}>
            {step.applyLabel}
            <ArrowRight className="ml-2 h-4 w-4" />
          </Link>
        </Button>
        <Button variant="outline" className="border-black text-black hover:bg-gray-100 hover:text-black" asChild>
          <Link href={step.href}>{step.read}</Link>
        </Button>
      </div>
    </div>
  );
}

function moveSelection(current: StepId, key: string): StepId | null {
  const index = stepIndex(current);
  if (key === "ArrowRight" || key === "ArrowDown") return steps[(index + 1) % steps.length].id;
  if (key === "ArrowLeft" || key === "ArrowUp") return steps[(index - 1 + steps.length) % steps.length].id;
  if (key === "Home") return steps[0].id;
  if (key === "End") return steps[steps.length - 1].id;
  return null;
}

export default function ProgrammeChooser() {
  const [selected, setSelected] = useState<StepId>("apprenticeship");
  const active = steps[stepIndex(selected)];
  const fill = `${((stepIndex(selected) + 1) / steps.length) * 100}%`;

  return (
    <div>
      <div
        role="radiogroup"
        aria-label="Three programmes, in order"
        className="grid grid-cols-3 gap-2 sm:gap-3"
        onKeyDown={(event) => {
          const next = moveSelection(selected, event.key);
          if (!next) return;
          event.preventDefault();
          setSelected(next);
          event.currentTarget.querySelector<HTMLButtonElement>(`[data-step="${next}"]`)?.focus();
        }}
      >
        {steps.map((step, index) => {
          const on = step.id === selected;
          return (
            <button
              key={step.id}
              type="button"
              role="radio"
              data-step={step.id}
              aria-checked={on}
              tabIndex={on ? 0 : -1}
              onClick={() => setSelected(step.id)}
              className={cn(
                "border px-2 py-3 sm:px-4 sm:py-4 text-center transition-colors focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-black focus-visible:ring-offset-2",
                on ? "border-black bg-black text-white" : "border-gray-200 bg-white text-black hover:border-black"
              )}
            >
              <p className="font-heading text-3xl sm:text-4xl tabular-nums leading-none">{step.weeks}</p>
              <p
                className={cn(
                  "mt-1 text-[10px] sm:text-xs uppercase tracking-[0.16em]",
                  on ? "text-white/70" : "text-gray-500"
                )}
              >
                weeks
              </p>
              <p className="mt-2 text-xs sm:text-sm font-medium leading-snug">{step.place}</p>
              <span className="sr-only">
                {step.name}. Step {index + 1} of 3.
              </span>
            </button>
          );
        })}
      </div>
      <div className="mt-3 h-px bg-gray-200" aria-hidden>
        <div className="h-px bg-black transition-[width] duration-300" style={{ width: fill }} />
      </div>
      <ProgrammeDetail step={active} index={stepIndex(selected)} />
    </div>
  );
}
