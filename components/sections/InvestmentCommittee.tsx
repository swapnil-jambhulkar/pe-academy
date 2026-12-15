import { committee } from "@/data/committee";
import { faculty } from "@/data/faculty";
import { CommitteeCards, FacultyCards } from "@/components/programme/SeatCards";
import Reveal from "@/components/ui/reveal";
import IcVoteDiagram from "@/components/charts/IcVoteDiagram";

export default function InvestmentCommittee() {
  return (
    <section id="committee" className="py-16 md:py-24 bg-white border-b border-gray-200 scroll-mt-24">
      <div className="container mx-auto px-4 sm:px-6 lg:px-8 max-w-5xl">
        <Reveal>
          <p className="text-xs font-semibold tracking-[0.2em] uppercase text-gray-500 mb-3">Judgement</p>
          <h2 className="text-3xl sm:text-4xl font-heading font-bold text-black mb-4">The investment committee</h2>
          <p className="text-base text-gray-700 leading-relaxed max-w-3xl mb-10">
            Three external members. They invest for a living, and they are not employees of the programme. They read
            the memoranda in advance, question for three hours, and vote. Names are withheld.
          </p>
        </Reveal>

        <Reveal>
          <IcVoteDiagram />
        </Reveal>

        <Reveal delayMs={80}>
          <CommitteeCards members={committee} />
          <div className="mt-16">
            <h3 className="text-2xl font-heading font-bold text-black mb-4">Guest faculty, redacted</h3>
            <p className="text-base text-gray-700 leading-relaxed max-w-3xl mb-8">
              Practitioners from transaction services, lending, and corporate law. The seat is described. The name is
              withheld.
            </p>
            <FacultyCards members={faculty} />
          </div>
        </Reveal>
      </div>
    </section>
  );
}
