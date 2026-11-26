"use client";

import { useEffect, useRef, useState } from "react";
import clsx from "clsx";

type MapEmbedProps = Readonly<{
  title: string;
  src: string;
  /** Sizes the box; the frame fills it, so the layout does not shift when the map loads. */
  className?: string;
}>;

/**
 * Embeds the map only once it is close to the viewport. A plain `loading="lazy"` iframe starts early on
 * phones (the browser's lazy-load margin is large), and the Google Maps scripts then compete with the
 * page's own content for bandwidth. The "open in maps" button next to it works without JavaScript.
 */
export function MapEmbed({ title, src, className }: MapEmbedProps) {
  const boxRef = useRef<HTMLDivElement>(null);
  const [isNear, setIsNear] = useState(false);

  useEffect(() => {
    const box = boxRef.current;
    if (!box) return;

    const observer = new IntersectionObserver(
      (entries) => {
        if (entries.some((entry) => entry.isIntersecting)) {
          setIsNear(true);
          observer.disconnect();
        }
      },
      { rootMargin: "200px" },
    );

    observer.observe(box);
    return () => observer.disconnect();
  }, []);

  return (
    <div ref={boxRef} className={clsx("bg-slate-100", className)}>
      {isNear ? (
        <iframe title={title} src={src} referrerPolicy="no-referrer-when-downgrade" className="block size-full" />
      ) : null}
    </div>
  );
}
