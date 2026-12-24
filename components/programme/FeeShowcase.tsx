import { headers } from "next/headers";
import { cn } from "@/lib/utils";
import { FEE_PROGRAMMES, feesForCountry, type FeeProgramme } from "@/lib/fees";

export default async function FeeShowcase({ highlight }: { highlight?: FeeProgramme }) {
  const country = (await headers()).get("x-vercel-ip-country");
  const view = await feesForCountry(country);

  return (
    <div>
      <div className="grid md:grid-cols-3 gap-3">
        {FEE_PROGRAMMES.map((programme) => {
          const fee = view.amounts[programme.id];
          const on = highlight === programme.id;
          return (
            <article
              key={programme.id}
              className={cn("border bg-white p-5", on ? "border-black" : "border-gray-200")}
            >
              <p className="text-[10px] font-semibold tracking-[0.16em] uppercase text-gray-500 mb-2">
                {programme.length}
              </p>
              <h3 className="font-heading text-lg font-semibold text-black leading-snug mb-4">{programme.name}</h3>
              <p className="font-heading text-3xl tabular-nums text-black">{fee ?? "Confirmed at offer"}</p>
            </article>
          );
        })}
      </div>
      <p className="mt-4 text-sm text-gray-600 leading-relaxed max-w-3xl">{view.note}</p>
    </div>
  );
}
