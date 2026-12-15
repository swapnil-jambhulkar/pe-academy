"use client";

import { useState } from "react";
import Link from "next/link";
import { ArrowRight } from "lucide-react";
import { Button } from "@/components/ui/button";
import { APPRENTICESHIP } from "@/lib/programmes";
import { cn } from "@/lib/utils";
import { apprenticeshipWeeks } from "@/components/programme/apprenticeship-content";

type Week = (typeof apprenticeshipWeeks)[number];

function WeekButton({ week, on, onSelect }: { week: Week; on: boolean; onSelect: () => void }) {
  return (
    <button
      type="button"
      role="radio"
      aria-checked={on}
      tabIndex={on ? 0 : -1}
      data-week={week.id}
      onClick={onSelect}
      className={cn(
        "w-full text-left border px-4 py-3 transition-colors focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-black",
        on ? "border-black bg-black text-white" : "border-gray-200 bg-white text-black hover:border-black"
      )}
    >
      <span className={cn("font-mono text-[10px] tracking-[0.16em]", on ? "text-white/60" : "text-gray-400")}>
        WEEK {week.id}
      </span>
      <span className="mt-1 block font-heading text-base font-semibold leading-snug">{week.title}</span>
    </button>
  );
}

function WeekDetail({ week }: { week: Week }) {
  return (
    <div aria-live="polite" className="border border-black bg-white p-6 md:p-8 h-full flex flex-col">
      <p className="text-[10px] font-semibold tracking-[0.16em] uppercase text-gray-500 mb-2">Week {week.id}</p>
      <h3 className="font-heading text-2xl font-semibold text-black mb-4">{week.title}</h3>
      <p className="text-base text-gray-800 leading-relaxed">{week.youLearn}</p>
      <dl className="mt-6 space-y-4 text-sm">
        <div>
          <dt className="text-[10px] font-semibold uppercase tracking-[0.16em] text-gray-500 mb-1">You hand in</dt>
          <dd className="text-gray-800 leading-relaxed">{week.youDo}</dd>
        </div>
        <div>
          <dt className="text-[10px] font-semibold uppercase tracking-[0.16em] text-gray-500 mb-1">Time</dt>
          <dd className="text-gray-800 leading-relaxed">{week.time}</dd>
        </div>
      </dl>
      <div className="mt-8">
        <Button className="bg-black text-white hover:bg-gray-900" asChild>
          <Link href={`${APPRENTICESHIP.applySlug}#application`}>
            Apply for this start
            <ArrowRight className="ml-2 h-4 w-4" />
          </Link>
        </Button>
      </div>
    </div>
  );
}

export default function ApprenticeshipWeeks() {
  const [selected, setSelected] = useState<string>(apprenticeshipWeeks[0].id);
  const active = apprenticeshipWeeks.find((week) => week.id === selected) ?? apprenticeshipWeeks[0];

  return (
    <div className="grid lg:grid-cols-[0.85fr_1.15fr] gap-4">
      <div
        role="radiogroup"
        aria-label="The six weeks"
        className="grid sm:grid-cols-2 lg:grid-cols-1 gap-2"
        onKeyDown={(event) => {
          const index = apprenticeshipWeeks.findIndex((week) => week.id === selected);
          const next =
            event.key === "ArrowDown" || event.key === "ArrowRight"
              ? apprenticeshipWeeks[(index + 1) % apprenticeshipWeeks.length]
              : event.key === "ArrowUp" || event.key === "ArrowLeft"
                ? apprenticeshipWeeks[(index - 1 + apprenticeshipWeeks.length) % apprenticeshipWeeks.length]
                : null;
          if (!next) return;
          event.preventDefault();
          setSelected(next.id);
          event.currentTarget.querySelector<HTMLButtonElement>(`[data-week="${next.id}"]`)?.focus();
        }}
      >
        {apprenticeshipWeeks.map((week) => (
          <WeekButton
            key={week.id}
            week={week}
            on={week.id === selected}
            onSelect={() => setSelected(week.id)}
          />
        ))}
      </div>
      <WeekDetail week={active} />
    </div>
  );
}
