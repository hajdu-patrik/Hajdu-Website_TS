"use client";

import { useState, type CSSProperties } from "react";
import clsx from "clsx";
import { Pause, Play } from "lucide-react";
import { Container } from "@/components/ui/Container";

type MarqueeTrackProps = Readonly<{
  names: readonly string[];
  /** Seconds for one pass of `names`. */
  duration: number;
}>;

/** Minimum items per half-track so even wide viewports never show a blank gap at the loop boundary. */
const MIN_ITEMS_PER_HALF = 14;

/**
 * Decorative scrolling row of company names. The accessible list lives next to it, so the row is
 * hidden from assistive technology; it pauses on hover, on the toggle and for reduced motion.
 */
export function MarqueeTrack({ names, duration }: MarqueeTrackProps) {
  const [isPaused, setIsPaused] = useState(false);

  if (names.length === 0) return null;

  const repeats = Math.max(1, Math.ceil(MIN_ITEMS_PER_HALF / names.length));
  const halfItems = Array.from({ length: repeats }, () => names).flat();
  const trackStyle: CSSProperties = { animationDuration: `${duration * repeats}s` };

  return (
    <>
      <div aria-hidden="true" className="group relative overflow-hidden">
        <div className="pointer-events-none absolute inset-y-0 left-0 z-10 w-20 bg-linear-to-r from-white to-transparent md:w-40" />
        <div className="pointer-events-none absolute inset-y-0 right-0 z-10 w-20 bg-linear-to-l from-white to-transparent md:w-40" />

        <div
          style={trackStyle}
          className={clsx(
            "flex w-max animate-marquee will-change-transform group-hover:animation-paused motion-reduce:animate-none",
            isPaused && "animation-paused",
          )}
        >
          {[0, 1].map((copyIndex) => (
            <div
              key={copyIndex}
              className="flex shrink-0 items-center gap-8 py-4 pr-8 whitespace-nowrap sm:gap-12 sm:pr-12 md:gap-24 md:pr-24"
            >
              {halfItems.map((name, index) => (
                <span
                  key={`${copyIndex}-${index}-${name}`}
                  className="text-xl font-black tracking-tighter text-ink-subtle uppercase sm:text-2xl md:text-4xl"
                >
                  {name}
                </span>
              ))}
            </div>
          ))}
        </div>
      </div>

      <Container className="mt-2 flex justify-end motion-reduce:hidden">
        <button
          type="button"
          onClick={() => setIsPaused((paused) => !paused)}
          aria-pressed={isPaused}
          aria-label="Animáció megállítása"
          className="inline-flex size-11 items-center justify-center rounded-xl border border-line bg-white text-ink-subtle shadow-sm transition-colors duration-200 hover:border-brand/40 hover:text-brand"
        >
          {isPaused ? <Play size={18} /> : <Pause size={18} />}
        </button>
      </Container>
    </>
  );
}
