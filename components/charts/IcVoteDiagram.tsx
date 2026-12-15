"use client";

import { useEffect, useRef, useState } from "react";
import { cn } from "@/lib/utils";
import { committee } from "@/data/committee";

const chairs = [
  { stance: "Challenge", ...committee[0] },
  { stance: "Challenge", ...committee[1] },
  { stance: "Vote", ...committee[2] },
];

export default function IcVoteDiagram() {
  const ref = useRef<HTMLDivElement>(null);
  const [active, setActive] = useState(false);
  const [selected, setSelected] = useState(0);

  useEffect(() => {
    const node = ref.current;
    if (!node) return;
    const observer = new IntersectionObserver(
      ([entry]) => {
        if (entry.isIntersecting) {
          setActive(true);
          observer.disconnect();
        }
      },
      { threshold: 0.35 }
    );
    observer.observe(node);
    return () => observer.disconnect();
  }, []);

  return (
    <div ref={ref} className="border border-gray-200 bg-white p-5 md:p-8 mb-10">
      <div className="grid lg:grid-cols-[1.1fr_0.9fr] gap-8 items-center">
        <div>
          <p className="text-xs font-semibold tracking-[0.2em] uppercase text-gray-500 mb-2">
            Room dynamics
          </p>
          <h3 className="text-xl font-heading font-bold text-black mb-3">
            Three chairs. Names withheld.
          </h3>
          <p className="text-sm text-gray-600 leading-relaxed mb-6 max-w-lg">
            External members read memoranda in advance. They question for three hours. They vote.
            The seat is described. The name is not.
          </p>

          <div role="group" aria-label="Investment committee room">
            <div className="grid grid-cols-3 gap-2">
              {chairs.map((chair, index) => {
                const isSelected = selected === index;
                return (
                  <button
                    key={chair.seat}
                    type="button"
                    onClick={() => setSelected(index)}
                    onMouseEnter={() => setSelected(index)}
                    className={cn(
                      "border-2 border-black px-1.5 py-3 text-center transition-colors",
                      isSelected ? "bg-black text-white" : "bg-white text-black"
                    )}
                    style={{
                      opacity: active ? 1 : 0,
                      transform: active ? "translateY(0)" : "translateY(-8px)",
                      transitionDelay: `${index * 140}ms`,
                    }}
                  >
                    <span className="block text-[10px] font-bold tracking-[0.08em]">
                      {String(index + 1).padStart(2, "0")}
                    </span>
                    <span className="mt-1 block text-xs sm:text-sm font-semibold leading-snug">{chair.sector}</span>
                    <span className={cn("mt-1 block text-[11px] sm:text-xs leading-snug", isSelected ? "text-white" : "text-gray-800")}>
                      {chair.firm}
                    </span>
                  </button>
                );
              })}
            </div>
            <div className="mx-auto mt-5 h-3 w-36 bg-black" aria-hidden />
            <p className="mt-2 text-center text-[11px] text-gray-500">Participant · live defence</p>
          </div>
        </div>

        <div className="space-y-3">
          {chairs.map((chair, index) => (
            <button
              key={chair.seat}
              type="button"
              onClick={() => setSelected(index)}
              className={cn(
                "w-full text-left border p-4 transition-all duration-300",
                selected === index
                  ? "border-black bg-black text-white shadow-[4px_4px_0_0_#000]"
                  : "border-gray-200 bg-white hover:border-black"
              )}
            >
              <div className="flex items-center justify-between mb-2">
                <p className="text-[10px] uppercase tracking-[0.16em] font-bold opacity-70">Redacted</p>
                <span className="text-[10px] uppercase tracking-[0.16em] font-bold opacity-70">
                  {chair.stance}
                </span>
              </div>
              <p className={cn("text-sm font-semibold", selected === index ? "text-white" : "text-black")}>
                {chair.sector}
              </p>
              <p className={cn("text-sm mt-0.5", selected === index ? "text-white" : "text-black")}>
                {chair.firm}
              </p>
              <p className={cn("text-sm leading-relaxed mt-2", selected === index ? "text-white/80" : "text-gray-700")}>
                {chair.profile}
              </p>
            </button>
          ))}
        </div>
      </div>
    </div>
  );
}
