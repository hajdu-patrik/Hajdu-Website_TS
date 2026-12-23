import clsx from "clsx";
import { Check, type LucideIcon } from "lucide-react";
import type { HTMLAttributes, ReactNode } from "react";
import { accents, type Accent } from "@/components/ui/accents";

const badgeSizes = {
  sm: { box: "rounded-xl p-2", icon: 18 },
  md: { box: "rounded-xl p-2.5", icon: 20 },
  lg: { box: "rounded-2xl p-3.5 sm:p-4", icon: 32 },
} as const;

type IconBadgeProps = Readonly<{
  icon: LucideIcon;
  accent?: Accent;
  tone?: "tint" | "solid";
  size?: keyof typeof badgeSizes;
  className?: string;
}>;

export function IconBadge({ icon: Icon, accent = "brand", tone = "tint", size = "md", className }: IconBadgeProps) {
  return (
    <span
      aria-hidden="true"
      className={clsx(
        "inline-flex shrink-0 items-center justify-center border",
        badgeSizes[size].box,
        tone === "solid" ? "border-brand/20 bg-brand text-white shadow-sm" : accents[accent].badge,
        className,
      )}
    >
      <Icon size={badgeSizes[size].icon} />
    </span>
  );
}

type FeatureCardProps = Readonly<{
  icon: LucideIcon;
  accent: Accent;
  title: ReactNode;
  titleAs?: "p" | "h2" | "h3";
  size?: "md" | "lg";
  as?: "article" | "li" | "div";
  /** Optional body text under the icon row. */
  children?: ReactNode;
}>;

/** A static card with an accent icon and short text. It is not interactive, so it has no hover state. */
export function FeatureCard({
  icon,
  accent,
  title,
  titleAs: Title = "p",
  size = "md",
  as: Tag = "article",
  children,
}: FeatureCardProps) {
  const large = size === "lg";

  return (
    <Tag className={clsx("card", large ? "p-5 sm:p-7" : "p-5")}>
      <div className={clsx("flex gap-4", large ? "items-center" : "items-start")}>
        <IconBadge icon={icon} accent={accent} />
        <Title
          className={clsx(
            large
              ? "text-base leading-snug font-black text-ink sm:text-lg"
              : "pt-1.5 text-sm leading-relaxed font-bold text-ink-soft sm:pt-1 sm:text-[0.9375rem]",
          )}
        >
          {title}
        </Title>
      </div>
      {children ? <div className="mt-3 text-sm leading-relaxed text-ink-muted sm:text-[0.9375rem]">{children}</div> : null}
    </Tag>
  );
}

type ContactItemProps = Readonly<{
  icon: LucideIcon;
  label: string;
  value: ReactNode;
  href?: string;
  /** Optional trailing control (e.g. a copy button) rendered inside the card, outside any anchor. */
  action?: ReactNode;
}>;

// Tighter below `xs`, so a phone number still fits on one line beside the copy button.
const contactCard = "card flex w-full items-center px-3 py-3.5 xs:px-4 sm:px-5 sm:py-4";
const contactCardHover = "transition-colors duration-200 hover:border-brand/40";
const contentGap = "gap-3 xs:gap-4";
const actionGap = "gap-2 xs:gap-3";

/** An icon, a small caps label and a value; full-width card with optional trailing action button. */
export function ContactItem({ icon, label, value, href, action }: ContactItemProps) {
  const inner = (
    <>
      <IconBadge icon={icon} size="sm" />
      <span className="min-w-0 flex-1">
        {/* The space is not rendered between blocks; it keeps the two apart for crawlers that read the raw text. */}
        <span className="label-caps block">{label}</span>{" "}
        <span className="mt-0.5 block text-sm font-bold break-words text-ink transition-colors group-hover:text-brand">
          {value}
        </span>
      </span>
    </>
  );

  if (!href) {
    return (
      <div className={clsx(contactCard, actionGap)}>
        <div className={clsx("flex min-w-0 flex-1 items-center", contentGap)}>{inner}</div>
        {action ? <div className="shrink-0">{action}</div> : null}
      </div>
    );
  }

  if (!action) {
    return (
      <a href={href} className={clsx(contactCard, contactCardHover, contentGap, "group")}>
        {inner}
      </a>
    );
  }

  return (
    <div className={clsx(contactCard, contactCardHover, actionGap)}>
      <a href={href} className={clsx("group flex min-w-0 flex-1 items-center", contentGap)}>
        {inner}
      </a>
      <div className="shrink-0">{action}</div>
    </div>
  );
}

type CheckListProps = Readonly<{
  items: readonly string[];
  className?: string;
}>;

/** A list of short statements, each with a brand check mark. */
export function CheckList({ items, className }: CheckListProps) {
  return (
    <ul className={clsx("space-y-3", className)}>
      {items.map((item) => (
        <li key={item} className="flex items-start gap-3 text-left text-sm leading-relaxed font-bold text-ink-soft sm:text-[0.9375rem]">
          <span
            aria-hidden="true"
            className="mt-0.5 inline-flex size-5 shrink-0 items-center justify-center rounded-full bg-brand/10 text-brand sm:mt-1"
          >
            <Check size={13} strokeWidth={3} />
          </span>
          {item}
        </li>
      ))}
    </ul>
  );
}

type PanelProps = HTMLAttributes<HTMLElement> &
  Readonly<{
    as?: "section" | "article" | "div";
  }>;

/** The large white surface that groups one section of an inner page. */
export function Panel({ as: Tag = "section", className, children, ...props }: PanelProps) {
  return (
    <Tag className={clsx("rounded-3xl border border-line bg-white p-5 shadow-xs sm:p-7 md:p-8", className)} {...props}>
      {children}
    </Tag>
  );
}
