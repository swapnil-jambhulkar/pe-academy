import Image from "next/image";
import { guildMbaCampuses } from "@/lib/guild";

export default function ApprenticeshipCampuses() {
  return (
    <ul className="grid grid-cols-2 sm:grid-cols-3 lg:grid-cols-4 gap-3">
      {guildMbaCampuses.map((campus) => (
        <li key={campus.id} className="border border-gray-200 bg-white h-24 flex items-center justify-center px-4">
          {campus.id === "columbia" ? (
            <span className="font-heading text-sm font-semibold text-black text-center leading-tight">
              Columbia Business School
            </span>
          ) : (
            <Image
              src={campus.logo}
              alt={campus.name}
              width={180}
              height={48}
              className="h-10 w-auto max-w-[150px] object-contain"
              unoptimized={campus.logo.endsWith(".svg")}
            />
          )}
        </li>
      ))}
    </ul>
  );
}
