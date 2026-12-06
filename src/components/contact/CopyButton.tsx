"use client";

import { useState } from "react";
import clsx from "clsx";
import { Check, Copy } from "lucide-react";

type CopyButtonProps = Readonly<{
  value: string;
  label: string;
  className?: string;
}>;

/** Copies a single contact value to the clipboard and briefly announces confirmation. */
export function CopyButton({ value, label, className }: CopyButtonProps) {
  const [copied, setCopied] = useState(false);

  const handleCopy = async () => {
    try {
      await navigator.clipboard.writeText(value);
      setCopied(true);
      window.setTimeout(() => setCopied(false), 2000);
    } catch {
      // Clipboard API may be unavailable on non-secure origins; fail silently.
    }
  };

  return (
    <button
      type="button"
      onClick={handleCopy}
      aria-label={copied ? `${label} másolva` : `${label} másolása`}
      title={copied ? "Másolva!" : `${label} másolása`}
      className={clsx(
        "inline-flex size-10 shrink-0 items-center justify-center rounded-xl border text-xs font-bold transition-colors duration-200 sm:size-11",
        copied
          ? "border-emerald-500/40 bg-emerald-500/10 text-emerald-700"
          : "border-line bg-slate-50/80 text-ink-subtle hover:border-brand/40 hover:bg-white hover:text-brand",
        className,
      )}
    >
      {copied ? <Check size={16} aria-hidden="true" /> : <Copy size={16} aria-hidden="true" />}
    </button>
  );
}
