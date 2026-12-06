import type { LucideIcon } from "lucide-react";
import type { ReactNode } from "react";
import { Button } from "@/components/ui/Button";

type ErrorAction = Readonly<{ label: string; icon: ReactNode }> &
  ({ href: string; onClick?: never } | { onClick: () => void; href?: never });

type ErrorPageCardProps = Readonly<{
  label: string;
  code: string;
  title: string;
  description: string;
  hint?: string;
  icon: LucideIcon;
  primaryAction: ErrorAction;
  secondaryAction?: ErrorAction;
}>;

function ActionButton({ action, variant }: Readonly<{ action: ErrorAction; variant: "primary" | "secondary" }>) {
  const content = (
    <>
      {action.icon}
      {action.label}
    </>
  );
  const className = "w-full gap-3 sm:w-auto";

  return action.href ? (
    <Button variant={variant} size="lg" href={action.href} className={className}>
      {content}
    </Button>
  ) : (
    <Button variant={variant} size="lg" onClick={action.onClick} className={className}>
      {content}
    </Button>
  );
}

/** Shared layout of the 404 page and the error boundaries. */
export function ErrorPageCard({
  label,
  code,
  title,
  description,
  hint,
  icon: Icon,
  primaryAction,
  secondaryAction,
}: ErrorPageCardProps) {
  return (
    <section
      aria-labelledby="error-page-title"
      className="flex min-h-[calc(100svh-8rem)] items-center justify-center bg-canvas px-4 py-12 sm:px-6 sm:py-16"
    >
      <div className="relative w-full max-w-3xl animate-fade-up rounded-3xl border border-line bg-white p-6 text-center shadow-xs sm:p-8 md:p-12">
        <div className="relative mx-auto mb-7 inline-flex rounded-2xl border border-brand/20 bg-brand/10 p-4 text-brand sm:mb-8 sm:p-5">
          <Icon size={72} strokeWidth={1.9} />
        </div>

        <p className="label-caps relative mb-2">{label}</p>
        <p className="relative mb-2 text-5xl leading-none font-black tracking-tight text-brand sm:text-6xl md:text-8xl">
          {code}
        </p>
        <h1 id="error-page-title" className="relative mb-4 text-xl font-bold text-ink sm:text-2xl md:text-4xl">
          {title}
        </h1>
        <p className="relative mx-auto max-w-2xl text-sm leading-relaxed text-ink-soft sm:text-base md:text-lg">
          {description}
        </p>
        {hint ? <p className="relative mx-auto mt-4 max-w-2xl text-sm text-ink-subtle">{hint}</p> : null}

        <div className="relative mt-10 flex flex-col justify-center gap-3 sm:flex-row">
          <ActionButton action={primaryAction} variant="primary" />
          {secondaryAction ? <ActionButton action={secondaryAction} variant="secondary" /> : null}
        </div>
      </div>
    </section>
  );
}
