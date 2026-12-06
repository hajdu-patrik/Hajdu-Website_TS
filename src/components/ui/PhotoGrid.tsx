"use client";

import { useEffect, useRef, useState, type MouseEvent } from "react";
import Image from "next/image";
import clsx from "clsx";
import { ChevronLeft, ChevronRight, Expand, X } from "lucide-react";
import type { Photo } from "@/content/media";

const layouts = {
  /** Landscape tiles in a 1/2/3 column grid. */
  tiles: {
    grid: "grid-cols-1 gap-5 sm:gap-8 md:grid-cols-2 lg:grid-cols-3",
    item: "h-64 rounded-3xl border border-line bg-slate-200 sm:h-72",
    frame: "",
    sizes: "(min-width: 1024px) 363px, (min-width: 768px) 50vw, 100vw",
  },
  /** Square photos with a light frame, three per row from `md`. */
  framed: {
    grid: "grid-cols-1 gap-6 md:grid-cols-3",
    item: "aspect-square rounded-4xl border border-line bg-linear-to-br from-white via-slate-50 to-cyan-50/35 p-2",
    frame: "rounded-3xl border border-line/80",
    sizes: "(min-width: 1200px) 330px, (min-width: 768px) 30vw, 100vw",
  },
} as const;

type PhotoGridProps = Readonly<{
  photos: readonly Photo[];
  layout: keyof typeof layouts;
}>;

/**
 * Interactive reference photo grid with a native modal <dialog> lightbox:
 * traps focus, closes on Escape or backdrop click and supports ArrowLeft/ArrowRight navigation.
 */
export function PhotoGrid({ photos, layout }: PhotoGridProps) {
  const style = layouts[layout];
  const dialogRef = useRef<HTMLDialogElement>(null);
  const closeButtonRef = useRef<HTMLButtonElement>(null);
  const [activeIndex, setActiveIndex] = useState<number | null>(null);

  const activePhoto = activeIndex === null ? null : photos[activeIndex];

  const openAt = (index: number) => {
    setActiveIndex(index);
    const dialog = dialogRef.current;
    if (dialog && !dialog.open) {
      dialog.showModal();
      closeButtonRef.current?.focus();
    }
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
    if (activeIndex === null) return;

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

  return (
    <>
      <ul className={clsx("grid", style.grid)}>
        {photos.map((photo, index) => (
          <li
            key={photo.src}
            className={clsx(
              "group relative overflow-hidden shadow-sm transition-shadow duration-300 hover:shadow-md",
              style.item,
            )}
          >
            <button
              type="button"
              onClick={() => openAt(index)}
              aria-label={`Kép nagyítása: ${photo.title ?? photo.alt}`}
              className={clsx(
                "relative block size-full cursor-zoom-in overflow-hidden text-left focus-visible:outline-offset-[-3px]",
                style.frame,
              )}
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
                className="pointer-events-none absolute top-3 right-3 inline-flex size-9 items-center justify-center rounded-xl bg-slate-950/60 text-white opacity-0 backdrop-blur-sm transition-opacity duration-200 group-focus-within:opacity-100 group-hover:opacity-100"
              >
                <Expand size={16} />
              </span>
              {photo.title ? (
                <span className="pointer-events-none absolute inset-x-0 bottom-0 flex flex-col justify-end bg-linear-to-t from-slate-950/85 via-slate-950/40 to-transparent px-4 pt-10 pb-3.5 text-white">
                  {photo.category ? (
                    <span className="text-[11px] font-bold tracking-label text-white/75 uppercase">
                      {photo.category}
                    </span>
                  ) : null}
                  <span className="text-sm leading-snug font-bold text-white">{photo.title}</span>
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
        className="m-auto w-full max-w-5xl rounded-4xl border border-line bg-white p-4 text-ink shadow-elevated backdrop:bg-slate-900/50 backdrop:backdrop-blur-sm sm:p-6"
      >
        {activePhoto && activeIndex !== null ? (
          <div className="flex flex-col gap-4">
            <div className="flex items-center justify-between gap-4 px-1">
              <div className="min-w-0">
                {activePhoto.category ? <p className="eyebrow">{activePhoto.category}</p> : null}
                <p className="mt-0.5 truncate text-base font-black text-ink sm:text-xl">
                  {activePhoto.title ?? activePhoto.alt}
                </p>
              </div>
              <div className="flex shrink-0 items-center gap-2.5">
                <span className="font-mono text-xs font-bold text-ink-subtle">
                  {activeIndex + 1} / {photos.length}
                </span>
                <button
                  ref={closeButtonRef}
                  type="button"
                  onClick={close}
                  aria-label="Nagyított kép bezárása"
                  className="inline-flex size-11 items-center justify-center rounded-xl border border-line bg-slate-50 text-ink transition-colors hover:border-brand/40 hover:bg-white hover:text-brand"
                >
                  <X size={20} />
                </button>
              </div>
            </div>

            <div className="relative aspect-16/10 w-full overflow-hidden rounded-3xl border border-line bg-slate-100">
              <Image
                src={activePhoto.src}
                alt={activePhoto.alt}
                fill
                sizes="(min-width: 1024px) 960px, 95vw"
                className="object-contain"
              />
            </div>

            <div className="flex flex-wrap items-center justify-between gap-3 px-1">
              <p className="text-sm text-ink-muted">{activePhoto.alt}</p>
              {photos.length > 1 ? (
                <div className="flex items-center gap-2">
                  <button
                    type="button"
                    onClick={() => step(-1)}
                    aria-label="Előző kép"
                    className="inline-flex size-11 items-center justify-center rounded-xl border border-line bg-slate-50 text-ink transition-colors hover:border-brand/40 hover:bg-white hover:text-brand"
                  >
                    <ChevronLeft size={20} />
                  </button>
                  <button
                    type="button"
                    onClick={() => step(1)}
                    aria-label="Következő kép"
                    className="inline-flex size-11 items-center justify-center rounded-xl border border-line bg-slate-50 text-ink transition-colors hover:border-brand/40 hover:bg-white hover:text-brand"
                  >
                    <ChevronRight size={20} />
                  </button>
                </div>
              ) : null}
            </div>
          </div>
        ) : null}
      </dialog>
    </>
  );
}
