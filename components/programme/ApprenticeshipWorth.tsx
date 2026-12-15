import Image from "next/image";
import Link from "next/link";
import { ArrowRight } from "lucide-react";
import { Button } from "@/components/ui/button";
import { APPRENTICESHIP, PAID_PROGRAMME_NOTE } from "@/lib/programmes";

const included = [
  "Weekend live sessions, eight to ten hours a week, for six weeks.",
  "A buyout model you build from a template, then a check that the numbers close.",
  "A short note on one industry.",
  "A yes or no on one company.",
  "A group of twenty. Not a lecture hall.",
];

export default function ApprenticeshipWorth() {
  return (
    <div className="grid lg:grid-cols-2 gap-10 lg:gap-16 items-start">
      <div className="grid grid-cols-[120px_1fr] sm:grid-cols-[160px_1fr] gap-5 items-start">
        <Image
          src="/images/swapnil.jpg"
          alt="Swapnil Jambhulkar, founder of Norland Academy and Stator Capital"
          width={160}
          height={192}
          className="w-full h-auto border border-gray-200 object-cover"
        />
        <div>
          <p className="text-[10px] font-semibold tracking-[0.16em] uppercase text-gray-500 mb-2">Who reads the work</p>
          <h3 className="font-heading text-2xl font-semibold text-black mb-3">Swapnil Jambhulkar</h3>
          <p className="text-sm text-gray-800 leading-relaxed">
            Founder of Norland Academy and of Stator Capital, a UK holding company acquiring owner-managed businesses.
            He reads the model and the company note.
          </p>
          <p className="mt-3 text-sm text-gray-600 leading-relaxed">
            Stator is working towards its first completion. The apprenticeship does not claim a record of closed deals.
            It claims the work you do in these six weeks.
          </p>
        </div>
      </div>
      <div>
        <p className="text-[10px] font-semibold tracking-[0.16em] uppercase text-gray-500 mb-2">What the fee covers</p>
        <ul className="space-y-3 text-sm text-gray-800 leading-relaxed mb-6">
          {included.map((line) => (
            <li key={line} className="border-b border-gray-200 pb-3">
              {line}
            </li>
          ))}
        </ul>
        <p className="text-sm text-gray-700 leading-relaxed mb-6">
          You are not charged on this form. {PAID_PROGRAMME_NOTE} You can decline the offer.
        </p>
        <Button className="bg-black text-white hover:bg-gray-900" asChild>
          <Link href={`${APPRENTICESHIP.applySlug}#application`}>
            Apply, then read the offer
            <ArrowRight className="ml-2 h-4 w-4" />
          </Link>
        </Button>
      </div>
    </div>
  );
}
