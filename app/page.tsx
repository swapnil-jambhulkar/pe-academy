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
      <section id="programmes" className="py-16 md:py-20 bg-gray-50 border-b border-gray-200 scroll-mt-24">
        <div className="container mx-auto px-4 sm:px-6 lg:px-8 max-w-5xl">
          <p className="text-xs font-semibold tracking-[0.2em] uppercase text-gray-500 mb-3">Three programmes</p>
          <h2 className="text-3xl sm:text-4xl font-heading font-bold text-black mb-3">
            Six, twelve, or forty-eight weeks.
          </h2>
          <p className="text-base text-gray-700 leading-relaxed max-w-3xl mb-8">
            Select one. A student or someone early in their career starts at six weeks. The other two are the longer
            desks.
          </p>
          <ProgrammeChooser />
        </div>
      </section>
      <CohortTicker />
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
