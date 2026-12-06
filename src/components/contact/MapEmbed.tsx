import clsx from "clsx";

type MapEmbedProps = Readonly<{
  title: string;
  src: string;
  /** Sizes the box; the frame fills it, so the layout does not shift when the map loads. */
  className?: string;
}>;

/** Always-loaded Google Maps embed with reserved container dimensions to prevent layout shift. */
export function MapEmbed({ title, src, className }: MapEmbedProps) {
  return (
    <div className={clsx("bg-slate-100", className)}>
      <iframe
        title={title}
        src={src}
        referrerPolicy="no-referrer-when-downgrade"
        className="block size-full"
      />
    </div>
  );
}
