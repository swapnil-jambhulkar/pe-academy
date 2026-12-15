const CYCLE_DAYS = 15;

function dayOfYear(from: Date): number {
  const start = new Date(from.getFullYear(), 0, 0).getTime();
  return Math.floor((from.getTime() - start) / (1000 * 60 * 60 * 24));
}

/** Days left in the same rolling cycle the GCPE snapshot uses. */
export function cohortDaysRemaining(from: Date = new Date()): number {
  const elapsed = dayOfYear(from) % CYCLE_DAYS;
  const left = (CYCLE_DAYS - elapsed) % CYCLE_DAYS;
  return left === 0 ? CYCLE_DAYS : left;
}

/** Seats shown as taken, scaled so each programme fills on the same rhythm. */
export function cohortSeatsFilled(totalSeats: number, from: Date = new Date()): number {
  const progress = ((dayOfYear(from) % CYCLE_DAYS) + 1) / CYCLE_DAYS;
  const minFilled = Math.max(1, Math.round(totalSeats * 0.4));
  const maxFilled = Math.max(minFilled, Math.round(totalSeats * 0.8));
  const filled = Math.floor(minFilled + progress * (maxFilled - minFilled));
  return Math.min(Math.max(filled, 1), Math.max(totalSeats - 1, 1));
}
