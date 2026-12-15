"use client";

import { useEffect, useState } from "react";
import Link from "next/link";
import { ArrowRight } from "lucide-react";
import { Button } from "@/components/ui/button";
import { APPRENTICESHIP, formatNextCohortStart } from "@/lib/programmes";
import { cn } from "@/lib/utils";

export default function ApprenticeshipApplyBar() {
  const [visible, setVisible] = useState(false);
  const start = formatNextCohortStart("long");

  useEffect(() => {
    const onScroll = () => {
      const apply = document.getElementById("apply");
      const top = apply?.getBoundingClientRect().top ?? Number.POSITIVE_INFINITY;
      const applyOnScreen = top < window.innerHeight - 40;
      setVisible(window.scrollY > 480 && !applyOnScreen);
    };
    onScroll();
    window.addEventListener("scroll", onScroll, { passive: true });
    return () => window.removeEventListener("scroll", onScroll);
  }, []);

  return (
    <div
      className={cn(
        "fixed bottom-0 inset-x-0 z-40 border-t border-black bg-white transition-transform duration-300",
        visible ? "translate-y-0" : "translate-y-full"
      )}
    >
      <div className="container mx-auto px-4 sm:px-6 lg:px-8 max-w-5xl py-3 pr-16 sm:pr-20 flex items-center justify-between gap-3">
        <p className="text-sm text-black">
          <span className="font-semibold">Next start {start}.</span>{" "}
          <span className="text-gray-600">{APPRENTICESHIP.seats} seats. The group starts together.</span>
        </p>
        <Button className="bg-black text-white hover:bg-gray-900 shrink-0" asChild>
          <Link href={`${APPRENTICESHIP.applySlug}#application`}>
            Apply
            <ArrowRight className="ml-2 h-4 w-4" />
          </Link>
        </Button>
      </div>
    </div>
  );
}
