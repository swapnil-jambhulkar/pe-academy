export type FeeProgramme = "apprenticeship" | "gcpe" | "pgp";

export const FEE_PROGRAMMES: { id: FeeProgramme; name: string; length: string }[] = [
  { id: "apprenticeship", name: "Private Equity Technical Bootcamp", length: "Six weeks" },
  { id: "gcpe", name: "GCPE", length: "Twelve weeks" },
  { id: "pgp", name: "PGP", length: "Forty-eight weeks" },
];

const USD_FEES: Record<FeeProgramme, number> = {
  apprenticeship: 499,
  gcpe: 1000,
  pgp: 3500,
};

const INDIA_FEES: Record<FeeProgramme, number | null> = {
  apprenticeship: 7999,
  gcpe: 42000,
  pgp: null,
};

export type FeeView = {
  amounts: Record<FeeProgramme, string | null>;
  note: string;
};

function formatUsd(amount: number): string {
  return `$${amount.toLocaleString("en-US")}`;
}

function formatInr(amount: number): string {
  return `₹${amount.toLocaleString("en-IN")}`;
}

function formatGbp(amount: number): string {
  return `£${Math.round(amount).toLocaleString("en-GB")}`;
}

async function usdToGbpRate(): Promise<number | null> {
  try {
    const response = await fetch("https://api.frankfurter.app/latest?from=USD&to=GBP", {
      next: { revalidate: 86400 },
    });
    if (!response.ok) return null;
    const body = (await response.json()) as { rates?: { GBP?: number } };
    return typeof body.rates?.GBP === "number" ? body.rates.GBP : null;
  } catch {
    return null;
  }
}

export async function feesForCountry(country: string | null): Promise<FeeView> {
  const code = (country ?? "US").toUpperCase();

  if (code === "IN") {
    return {
      amounts: {
        apprenticeship: INDIA_FEES.apprenticeship ? formatInr(INDIA_FEES.apprenticeship) : null,
        gcpe: INDIA_FEES.gcpe ? formatInr(INDIA_FEES.gcpe) : null,
        pgp: null,
      },
      note: "Fees for India. You are not charged when you apply. You can decline the offer.",
    };
  }

  if (code === "GB") {
    const rate = await usdToGbpRate();
    if (rate) {
      return {
        amounts: {
          apprenticeship: formatGbp(USD_FEES.apprenticeship * rate),
          gcpe: formatGbp(USD_FEES.gcpe * rate),
          pgp: formatGbp(USD_FEES.pgp * rate),
        },
        note: "Shown in pounds, converted from the US fee. You are not charged when you apply. You can decline the offer.",
      };
    }
  }

  return {
    amounts: {
      apprenticeship: formatUsd(USD_FEES.apprenticeship),
      gcpe: formatUsd(USD_FEES.gcpe),
      pgp: formatUsd(USD_FEES.pgp),
    },
    note: "Fees in US dollars. You are not charged when you apply. You can decline the offer.",
  };
}
