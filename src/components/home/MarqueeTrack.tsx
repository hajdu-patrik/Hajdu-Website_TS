import type { CSSProperties } from "react";
import type { CompanyLink } from "@/content/home";

type MarqueeTrackProps = Readonly<{
  companies: readonly CompanyLink[];
  /** Seconds for one pass of `companies`. */
  duration: number;
}>;

/** Minimum items per half-track so even wide viewports never show a blank gap at the loop boundary. */
const MIN_ITEMS_PER_HALF = 14;

/**
 * Continuously scrolling row of clickable company links. Only the first unique pass is exposed to
 * assistive technology and keyboard tabbing; repeated loop copies stay clickable by pointer without
 * duplicating links for screen readers.
 */
export function MarqueeTrack({ companies, duration }: MarqueeTrackProps) {
  if (companies.length === 0) return null;

  const repeats = Math.max(1, Math.ceil(MIN_ITEMS_PER_HALF / companies.length));
  const halfItems = Array.from({ length: repeats }, () => companies).flat();
  const trackStyle = { "--marquee-duration": `${duration * repeats}s` } as CSSProperties;

  return (
    <div className="marquee-group relative overflow-hidden">
      <div
        aria-hidden="true"
        className="pointer-events-none absolute inset-y-0 left-0 z-10 w-20 bg-linear-to-r from-white to-transparent md:w-40"
      />
      <div
        aria-hidden="true"
        className="pointer-events-none absolute inset-y-0 right-0 z-10 w-20 bg-linear-to-l from-white to-transparent md:w-40"
      />

      <div style={trackStyle} className="marquee-track">
        {[0, 1].map((copyIndex) => (
          <div
            key={copyIndex}
            aria-hidden={copyIndex === 1 ? true : undefined}
            className="flex shrink-0 items-center gap-8 py-4 pr-8 whitespace-nowrap sm:gap-12 sm:pr-12 md:gap-24 md:pr-24"
          >
            {halfItems.map((company, index) => {
              const isDuplicate = copyIndex === 1 || index >= companies.length;

              return (
                <a
                  key={`${copyIndex}-${index}-${company.name}`}
                  href={company.url}
                  target="_blank"
                  rel="noopener noreferrer"
                  tabIndex={isDuplicate ? -1 : undefined}
                  aria-hidden={isDuplicate ? true : undefined}
                  className="inline-flex min-h-11 items-center text-lg font-black tracking-tighter text-ink-subtle uppercase transition-colors duration-200 hover:text-brand sm:text-xl md:text-3xl"
                >
                  {`${company.name} `}
                </a>
              );
            })}
          </div>
        ))}
      </div>
    </div>
  );
}
