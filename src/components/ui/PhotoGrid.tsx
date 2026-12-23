"use client";

import { useEffect, useRef, useState, type MouseEvent, type TouchEvent } from "react";
import Image from "next/image";
import clsx from "clsx";
import { ChevronLeft, ChevronRight, Expand, X } from "lucide-react";
import type { Photo } from "@/content/media";

const layouts = {
  /** Landscape tiles in a 1/2/3 column grid. */
  tiles: {
    grid: "grid-cols-1 gap-5 sm:gap-6 md:grid-cols-2 lg:grid-cols-3",
    item: "aspect-4/3 rounded-2xl border border-line bg-slate-200",
    sizes: "(min-width: 1024px) 363px, (min-width: 768px) 50vw, 100vw",
  },
  /** Square photos, three per row from `md`. */
  framed: {
    grid: "grid-cols-1 gap-5 sm:gap-6 md:grid-cols-3",
    item: "aspect-square rounded-2xl border border-line bg-slate-200",
    sizes: "(min-width: 1200px) 330px, (min-width: 768px) 30vw, 100vw",
  },
} as const;

/** Horizontal finger travel (px) that counts as a swipe in the lightbox. */
const SWIPE_THRESHOLD = 50;

const navButton =
  "absolute top-1/2 z-10 inline-flex size-11 -translate-y-1/2 items-center justify-center rounded-full border border-white/60 bg-white/85 text-ink shadow-md backdrop-blur-sm transition-colors duration-200 hover:bg-white hover:text-brand sm:size-12";

type PhotoGridProps = Readonly<{
  photos: readonly Photo[];
  layout: keyof typeof layouts;
}>;

/**
 * Interactive reference photo grid with a native modal <dialog> lightbox:
 * traps focus, closes on Escape or backdrop click, and steps with the arrow keys, the side buttons or a swipe.
 */
export function PhotoGrid({ photos, layout }: PhotoGridProps) {
  const style = layouts[layout];
  const dialogRef = useRef<HTMLDialogElement>(null);
  const closeButtonRef = useRef<HTMLButtonElement>(null);
  const touchStartX = useRef<number | null>(null);
  const [activeIndex, setActiveIndex] = useState<number | null>(null);

  const activePhoto = activeIndex === null ? null : photos[activeIndex];
  const canStep = photos.length > 1;
  const isOpen = activeIndex !== null;

  // The dialog content renders only after the state update, so focus the close button once it exists.
  useEffect(() => {
    if (isOpen) closeButtonRef.current?.focus();
  }, [isOpen]);

  const openAt = (index: number) => {
    setActiveIndex(index);
    const dialog = dialogRef.current;
    if (dialog && !dialog.open) dialog.showModal();
  };

  const close = () => {
    dialogRef.current?.close();
  };

  const step = (delta: number) => {
    setActiveIndex((current) => {
      if (current === null) return null;
      return (current + delta + photos.length) % photos.length;
    });
  };

  useEffect(() => {
    if (activeIndex === null || photos.length < 2) return;

    const onKeyDown = (event: KeyboardEvent) => {
      if (event.key === "ArrowRight") {
        event.preventDefault();
        setActiveIndex((current) => (current === null ? null : (current + 1) % photos.length));
      } else if (event.key === "ArrowLeft") {
        event.preventDefault();
        setActiveIndex((current) => (current === null ? null : (current - 1 + photos.length) % photos.length));
      }
    };

    window.addEventListener("keydown", onKeyDown);
    return () => window.removeEventListener("keydown", onKeyDown);
  }, [activeIndex, photos.length]);

  const closeOnBackdropClick = (event: MouseEvent<HTMLDialogElement>) => {
    if (event.target === dialogRef.current) close();
  };

  const onTouchStart = (event: TouchEvent<HTMLDivElement>) => {
    touchStartX.current = event.touches[0]?.clientX ?? null;
  };

  const onTouchEnd = (event: TouchEvent<HTMLDivElement>) => {
    const startX = touchStartX.current;
    touchStartX.current = null;
    const endX = event.changedTouches[0]?.clientX;
    if (!canStep || startX === null || endX === undefined) return;

    const deltaX = endX - startX;
    if (Math.abs(deltaX) >= SWIPE_THRESHOLD) step(deltaX < 0 ? 1 : -1);
  };

  return (
    <>
      <ul className={clsx("grid", style.grid)}>
        {photos.map((photo, index) => (
          <li key={photo.src} className={clsx("group relative overflow-hidden shadow-xs", style.item)}>
            <button
              type="button"
              onClick={() => openAt(index)}
              aria-label={`Kép nagyítása: ${photo.category ? `${photo.category}, ` : ""}${photo.title ?? photo.alt}`}
              className="relative block size-full cursor-zoom-in overflow-hidden text-left focus-visible:outline-offset-[-3px]"
            >
              <Image
                src={photo.src}
                alt={photo.alt}
                fill
                sizes={style.sizes}
                className="object-cover transition-transform duration-700 group-focus-within:scale-103 group-hover:scale-103"
              />
              <span
                aria-hidden="true"
                className="pointer-events-none absolute top-3 right-3 inline-flex size-9 items-center justify-center rounded-xl bg-slate-950/55 text-white opacity-0 backdrop-blur-sm transition-opacity duration-200 group-focus-within:opacity-100 group-hover:opacity-100"
              >
                <Expand size={16} />
              </span>
              {photo.title ? (
                <span className="pointer-events-none absolute inset-x-0 bottom-0 flex flex-col justify-end bg-linear-to-t from-slate-950/85 via-slate-950/40 to-transparent px-4 pt-12 pb-4 text-white">
                  {photo.category ? (
                    <span className="text-[11px] font-bold tracking-label text-white/75 uppercase">
                      {photo.category}
                    </span>
                  ) : null}{" "}
                  <span className="mt-0.5 text-sm leading-snug font-bold text-white">{photo.title}</span>
                </span>
              ) : null}
            </button>
          </li>
        ))}
      </ul>

      <dialog
        ref={dialogRef}
        aria-label="Referenciafotó nagyítva"
        onClose={() => setActiveIndex(null)}
        onClick={closeOnBackdropClick}
        className="m-auto max-h-[calc(100svh-1.5rem)] w-[calc(100%-1.5rem)] max-w-5xl overflow-y-auto overscroll-contain rounded-3xl border border-line bg-white p-0 text-ink shadow-elevated backdrop:bg-slate-950/60 backdrop:backdrop-blur-sm"
      >
        {activePhoto && activeIndex !== null ? (
          <div className="flex flex-col">
            <div className="flex items-start justify-between gap-4 px-5 pt-5 pb-4 sm:px-6">
              <div className="min-w-0">
                {activePhoto.category ? <p className="eyebrow">{activePhoto.category}</p> : null}
                <p className="mt-1 line-clamp-2 text-base leading-snug font-black text-ink sm:text-lg">
                  {activePhoto.title ?? activePhoto.alt}
                </p>
              </div>
              <button
                ref={closeButtonRef}
                type="button"
                onClick={close}
                aria-label="Nagyított kép bezárása"
                className="btn-icon"
              >
                <X size={20} />
              </button>
            </div>

            <div
              onTouchStart={onTouchStart}
              onTouchEnd={onTouchEnd}
              className="relative aspect-4/3 max-h-[58svh] w-full touch-pan-y overflow-hidden bg-slate-900 sm:aspect-16/10"
            >
              {/* The same photo, blurred and cropped, fills the bars beside or above a contained image. */}
              <Image
                src={activePhoto.src}
                alt=""
                aria-hidden="true"
                fill
                sizes="10vw"
                className="scale-110 object-cover opacity-60 blur-2xl"
              />
              <Image
                key={activePhoto.src}
                src={activePhoto.src}
                alt={activePhoto.alt}
                fill
                sizes="(min-width: 1024px) 1024px, 100vw"
                className="object-contain"
              />

              {canStep ? (
                <>
                  <button
                    type="button"
                    onClick={() => step(-1)}
                    aria-label="Előző kép"
                    className={clsx(navButton, "left-3 sm:left-4")}
                  >
                    <ChevronLeft size={22} />
                  </button>
                  <button
                    type="button"
                    onClick={() => step(1)}
                    aria-label="Következő kép"
                    className={clsx(navButton, "right-3 sm:right-4")}
                  >
                    <ChevronRight size={22} />
                  </button>
                  <p
                    aria-live="polite"
                    className="absolute bottom-3 left-1/2 z-10 -translate-x-1/2 rounded-full bg-slate-950/65 px-3 py-1 text-xs font-bold text-white tabular-nums backdrop-blur-sm"
                  >
                    {activeIndex + 1} / {photos.length}
                  </p>
                </>
              ) : null}
            </div>

            <p className="px-5 py-4 text-sm leading-relaxed text-ink-muted sm:px-6">{activePhoto.alt}</p>
          </div>
        ) : null}
      </dialog>
    </>
  );
}
