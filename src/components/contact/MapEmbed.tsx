"use client";

import { useEffect, useRef, useState } from "react";
import clsx from "clsx";

/** How far ahead of the viewport the map starts loading, so it is usually ready when the visitor reaches it. */
const LOAD_AHEAD = "1000px";

type MapEmbedProps = Readonly<{
  title: string;
  src: string;
  /** Sizes the box; the frame fills it, so the layout does not shift when the map loads. */
  className?: string;
}>;

/**
 * Google Maps embed that appears without a click, but only loads once it is near the visible area: it transfers about
 * 440 KB, more than the rest of the page, and on a phone it is several screens down. `loading="lazy"` is not enough,
 * because Chromium starts lazy frames up to 2500 px early, which on this page means immediately.
 */
export function MapEmbed({ title, src, className }: MapEmbedProps) {
  const boxRef = useRef<HTMLDivElement>(null);
  const [isNear, setIsNear] = useState(false);

  useEffect(() => {
    const box = boxRef.current;
    if (!box) return;

    const observer = new IntersectionObserver(
      (entries) => {
        if (!entries.some((entry) => entry.isIntersecting)) return;
        setIsNear(true);
        observer.disconnect();
      },
      { rootMargin: LOAD_AHEAD },
    );

    observer.observe(box);
    return () => observer.disconnect();
  }, []);

  const frame = (
    <iframe title={title} src={src} referrerPolicy="no-referrer-when-downgrade" className="block size-full" />
  );

  return (
    <div ref={boxRef} className={clsx("bg-slate-100", className)}>
      {isNear ? frame : <noscript>{frame}</noscript>}
    </div>
  );
}
