/** Hungarian public holidays with a fixed date, as "month-day". 24 December has been one since 2025. */
const FIXED_HOLIDAYS: ReadonlySet<string> = new Set([
  "1-1",
  "3-15",
  "5-1",
  "8-20",
  "10-23",
  "11-1",
  "12-24",
  "12-25",
  "12-26",
]);

/** Days from Easter Sunday: Good Friday, Easter Monday and Whit Monday. */
const EASTER_OFFSETS: readonly number[] = [-2, 1, 50];

const DAY_MS = 86_400_000;

/** Easter Sunday as a UTC timestamp (anonymous Gregorian algorithm). */
function easterSunday(year: number): number {
  const a = year % 19;
  const b = Math.floor(year / 100);
  const c = year % 100;
  const d = (19 * a + b - Math.floor(b / 4) - Math.floor((b - Math.floor((b + 8) / 25) + 1) / 3) + 15) % 30;
  const e = (32 + 2 * (b % 4) + 2 * Math.floor(c / 4) - d - (c % 4)) % 7;
  const f = d + e - 7 * Math.floor((a + 11 * d + 22 * e) / 451) + 114;
  return Date.UTC(year, Math.floor(f / 31) - 1, (f % 31) + 1);
}

/** Whether a calendar day (month 1-12) is a Hungarian public holiday. */
export function isHungarianHoliday(year: number, month: number, day: number): boolean {
  if (FIXED_HOLIDAYS.has(`${month}-${day}`)) return true;
  return EASTER_OFFSETS.includes((Date.UTC(year, month - 1, day) - easterSunday(year)) / DAY_MS);
}
