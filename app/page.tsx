import type { Metadata } from "next";
import Hero from "@/components/sections/Hero";
import ProgrammeChooser from "@/components/sections/ProgrammeChooser";
import CohortTicker from "@/components/sections/CohortTicker";
import WhoThisIsFor from "@/components/sections/WhoThisIsFor";
import WhatIsMissing from "@/components/sections/WhatIsMissing";
import ProgrammeArc from "@/components/sections/ProgrammeArc";
import WhatYouLeaveWith from "@/components/sections/WhatYouLeaveWith";
import InvestmentCommittee from "@/components/sections/InvestmentCommittee";
import FreeBeforeYouApply from "@/components/sections/FreeBeforeYouApply";
import WhoRunsIt from "@/components/sections/WhoRunsIt";
import FinalCTA from "@/components/sections/FinalCTA";
import FloatingCTA from "@/components/ui/floating-cta";
import ScrollProgress from "@/components/ui/scroll-progress";
import SectionRail from "@/components/ui/section-rail";

export const metadata: Metadata = {
  alternates: { canonical: "/" },
};

export default function Home() {
  return (
    <>
      <ScrollProgress />
      <SectionRail />
      <Hero />
      <CohortTicker />
      <section id="programmes" className="py-8 md:py-10 bg-gray-50 border-b border-gray-200 scroll-mt-24">
        <div className="container mx-auto px-4 sm:px-6 lg:px-8 max-w-5xl">
          <div className="flex flex-col sm:flex-row sm:items-end sm:justify-between gap-2 mb-4">
            <h2 className="text-2xl sm:text-3xl font-heading font-bold text-black">
              Six, twelve, or forty-eight weeks.
            </h2>
            <p className="text-sm text-gray-600">A student starts at six weeks.</p>
          </div>
          <ProgrammeChooser />
        </div>
      </section>
      <WhoThisIsFor />
      <WhatIsMissing />
      <ProgrammeArc />
      <WhatYouLeaveWith />
      <InvestmentCommittee />
      <FreeBeforeYouApply />
      <WhoRunsIt />
      <FinalCTA />
      <FloatingCTA />
    </>
  );
}
