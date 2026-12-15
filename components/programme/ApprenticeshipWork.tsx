"use client";

import { useState } from "react";
import { cn } from "@/lib/utils";
import { finishedWork } from "@/components/programme/apprenticeship-content";

export default function ApprenticeshipWork() {
  const [selected, setSelected] = useState<string>(finishedWork[0].id);
  const active = finishedWork.find((item) => item.id === selected) ?? finishedWork[0];

  return (
    <div className="grid lg:grid-cols-[0.9fr_1.1fr] gap-4">
      <div className="grid gap-2">
        {finishedWork.map((item, index) => {
          const on = item.id === selected;
          return (
            <button
              key={item.id}
              type="button"
              aria-pressed={on}
              onClick={() => setSelected(item.id)}
              className={cn(
                "border bg-white px-4 py-4 text-left transition-colors focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-black",
                on ? "border-black bg-black text-white" : "border-gray-200 hover:border-black"
              )}
            >
              <span className={cn("font-mono text-[10px] tracking-[0.16em]", on ? "text-white/60" : "text-gray-400")}>
                {String(index + 1).padStart(2, "0")}
              </span>
              <span className="mt-1 block font-heading text-lg font-semibold leading-snug">{item.title}</span>
            </button>
          );
        })}
      </div>
      <div aria-live="polite" className="border border-black bg-white p-6 md:p-8">
        <h3 className="font-heading text-2xl font-semibold text-black mb-3">{active.title}</h3>
        <p className="text-base text-gray-800 leading-relaxed">{active.body}</p>
        <p className="mt-6 text-sm text-gray-600 leading-relaxed">
          We do not place anyone, and we do not claim to. You leave with the work.
        </p>
      </div>
    </div>
  );
}
