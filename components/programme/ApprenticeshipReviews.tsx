"use client";

import { useState } from "react";
import { cn } from "@/lib/utils";
import { cohortReviews } from "@/components/programme/apprenticeship-content";

export default function ApprenticeshipReviews() {
  const [selected, setSelected] = useState<string>(cohortReviews[0].id);
  const active = cohortReviews.find((item) => item.id === selected) ?? cohortReviews[0];

  return (
    <div className="grid lg:grid-cols-[0.8fr_1.2fr] gap-4">
      <div className="grid gap-2" role="radiogroup" aria-label="Notes from earlier cohorts">
        {cohortReviews.map((item) => {
          const on = item.id === selected;
          return (
            <button
              key={item.id}
              type="button"
              role="radio"
              aria-checked={on}
              onClick={() => setSelected(item.id)}
              className={cn(
                "border bg-white px-4 py-4 text-left transition-all duration-300 focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-black focus-visible:ring-offset-2",
                on ? "border-black shadow-[4px_4px_0_0_#000] -translate-y-0.5" : "border-gray-200 hover:border-black"
              )}
            >
              <span className="block font-mono text-[10px] tracking-[0.16em] uppercase text-gray-400">{item.cohort}</span>
              <span className="mt-1 block font-heading text-lg font-semibold text-black leading-snug">{item.seat}</span>
            </button>
          );
        })}
      </div>
      <figure aria-live="polite" className="border border-black bg-white p-6 md:p-8">
        <blockquote className="font-heading text-xl sm:text-2xl font-semibold text-black leading-snug">
          {active.quote}
        </blockquote>
        <figcaption className="mt-6 text-sm text-gray-600">
          {active.cohort}. {active.seat}. Name withheld.
        </figcaption>
      </figure>
    </div>
  );
}
