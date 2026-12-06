/** Colour accents for icon badges; the full class strings stay here so Tailwind can see them. */
export const accents = {
  brand: { badge: "border-brand/20 bg-brand/10 text-brand" },
  cyan: { badge: "border-cyan-500/20 bg-cyan-500/10 text-cyan-700" },
  teal: { badge: "border-teal-500/20 bg-teal-500/10 text-teal-700" },
  amber: { badge: "border-amber-500/20 bg-amber-500/10 text-amber-700" },
} as const;

export type Accent = keyof typeof accents;

const accentCycle: readonly Accent[] = ["brand", "cyan", "teal", "amber"];

/** Cycles through the accents so neighbouring cards differ. */
export function accentAt(index: number): Accent {
  return accentCycle[index % accentCycle.length];
}
