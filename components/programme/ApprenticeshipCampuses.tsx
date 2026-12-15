import Image from "next/image";
import { guildMbaCampuses } from "@/lib/guild";

export default function ApprenticeshipCampuses() {
  return (
    <ul className="grid grid-cols-2 sm:grid-cols-3 lg:grid-cols-4 gap-3">
      {guildMbaCampuses.map((campus) => (
        <li key={campus.id} className="border border-gray-200 bg-white min-h-28 flex flex-col items-center justify-center gap-2 px-3 py-4">
          {campus.id === "columbia" ? (
            <span className="font-heading text-sm font-semibold text-black text-center leading-tight">
              Columbia Business School
            </span>
          ) : (
            <>
              <Image
                src={campus.logo}
                alt=""
                width={180}
                height={48}
                className="h-10 w-auto max-w-[140px] object-contain"
                unoptimized={campus.logo.endsWith(".svg")}
              />
              <span className="text-xs font-medium text-gray-800 text-center leading-tight">{campus.name}</span>
            </>
          )}
        </li>
      ))}
    </ul>
  );
}
