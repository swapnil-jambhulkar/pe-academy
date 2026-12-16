"use client";

import { useState } from "react";
import Link from "next/link";
import { ArrowRight } from "lucide-react";
import { Button } from "@/components/ui/button";
import { APPRENTICESHIP } from "@/lib/programmes";
import { cn } from "@/lib/utils";
import { fitSeats } from "@/components/programme/apprenticeship-content";

export default function ApprenticeshipFit() {
  const [selected, setSelected] = useState<string>(fitSeats[0].id);
  const active = fitSeats.find((seat) => seat.id === selected) ?? fitSeats[0];

  return (
    <div>
      <div className="grid md:grid-cols-3 gap-3 mb-4">
        {fitSeats.map((seat) => {
          const on = seat.id === selected;
          return (
            <button
              key={seat.id}
              type="button"
              aria-pressed={on}
              onClick={() => setSelected(seat.id)}
              className={cn(
                "border p-5 text-left font-heading text-lg font-semibold leading-snug transition-colors focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-white focus-visible:ring-offset-2 focus-visible:ring-offset-black",
                on ? "border-white" : "border-white/30 hover:border-white"
              )}
              style={{ backgroundColor: "#141414", color: "#ffffff" }}
            >
              {seat.label}
            </button>
          );
        })}
      </div>
      <div aria-live="polite" className="border border-white/30 p-6 md:p-8" style={{ backgroundColor: "#141414" }}>
        <p className="text-base leading-relaxed max-w-3xl mb-6" style={{ color: "#ffffff" }}>
          {active.answer}
        </p>
        <Button className="bg-white text-black hover:bg-gray-100" asChild>
          <Link href={`${APPRENTICESHIP.applySlug}#application`}>
            Apply for the Technical Bootcamp
            <ArrowRight className="ml-2 h-4 w-4" />
          </Link>
        </Button>
      </div>
    </div>
  );
}
