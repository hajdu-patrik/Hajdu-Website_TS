"use client";

import { useSyncExternalStore } from "react";
import clsx from "clsx";
import { ChevronUp } from "lucide-react";

const SHOW_AFTER_PX = 400;

function subscribe(onChange: () => void) {
  globalThis.addEventListener("scroll", onChange, { passive: true });
  return () => globalThis.removeEventListener("scroll", onChange);
}

const isPastThreshold = () => globalThis.scrollY > SHOW_AFTER_PX;
const isPastThresholdOnServer = () => false;

/** Jumps to `#top` (the body), so keyboard focus restarts at the top of the page as well. */
export function ScrollToTop() {
  const isVisible = useSyncExternalStore(subscribe, isPastThreshold, isPastThresholdOnServer);

  return (
    <a
      href="#top"
      aria-label="Vissza az oldal tetejére"
      className={clsx(
        "fixed right-4 bottom-[max(1.25rem,env(safe-area-inset-bottom))] z-40 inline-flex size-12 items-center justify-center rounded-xl bg-brand text-white shadow-lg shadow-brand/25 transition-[opacity,translate,visibility,background-color] duration-300 hover:bg-brand-hover sm:right-6 sm:bottom-6",
        isVisible ? "visible translate-y-0 opacity-100" : "invisible translate-y-5 opacity-0",
      )}
    >
      <ChevronUp size={22} strokeWidth={2.75} />
    </a>
  );
}
