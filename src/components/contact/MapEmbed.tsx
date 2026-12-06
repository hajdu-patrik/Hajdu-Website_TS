"use client";

import { useState } from "react";
import clsx from "clsx";
import { MapPin, SquareArrowOutUpRight } from "lucide-react";
import { Button } from "@/components/ui/Button";
import { company } from "@/content/site";

type MapEmbedProps = Readonly<{
  title: string;
  src: string;
  /** Sizes the box; the frame fills it, so the layout does not shift when the map loads. */
  className?: string;
}>;

/**
 * Click-to-load Google Maps embed: avoids sending visitor data to Google or downloading map
 * scripts until the visitor explicitly asks to view the interactive map.
 */
export function MapEmbed({ title, src, className }: MapEmbedProps) {
  const [loaded, setLoaded] = useState(false);

  if (loaded) {
    return (
      <div className={clsx("bg-slate-100", className)}>
        <iframe title={title} src={src} referrerPolicy="no-referrer-when-downgrade" className="block size-full" />
      </div>
    );
  }

  return (
    <div
      className={clsx(
        "grid-pattern relative flex flex-col items-center justify-center bg-slate-50 px-6 py-8 text-center",
        className,
      )}
    >
      <span
        aria-hidden="true"
        className="mb-4 inline-flex size-14 items-center justify-center rounded-2xl border border-brand/20 bg-white text-brand shadow-sm"
      >
        <MapPin size={26} />
      </span>
      <p className="text-base font-black text-ink sm:text-lg">{company.address.full}</p>
      <p className="mt-2 max-w-md text-xs leading-relaxed text-ink-muted sm:text-sm">
        Adatvédelmi okokból a Google Térkép csak kattintásra töltődik be. A betöltéssel a Google adatkezelési
        feltételei lépnek érvénybe.
      </p>
      <div className="mt-6 flex flex-wrap items-center justify-center gap-3">
        <Button size="sm" onClick={() => setLoaded(true)}>
          Interaktív térkép betöltése
        </Button>
        <Button variant="secondary" size="sm" href={company.mapUrl} target="_blank" rel="noopener noreferrer">
          Megnyitás új lapon
          <SquareArrowOutUpRight size={13} />
        </Button>
      </div>
    </div>
  );
}
