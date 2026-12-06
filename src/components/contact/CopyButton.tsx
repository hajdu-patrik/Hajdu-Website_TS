"use client";

import { useEffect, useState } from "react";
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

  useEffect(() => {
    if (!copied) return;
    const timer = window.setTimeout(() => setCopied(false), 2000);
    return () => window.clearTimeout(timer);
  }, [copied]);

  const handleCopy = async () => {
    try {
      await navigator.clipboard.writeText(value);
      setCopied(true);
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
        "btn-icon",
        copied && "border-emerald-500/40 bg-emerald-50 text-emerald-700 hover:border-emerald-500/40 hover:text-emerald-700",
        className,
      )}
    >
      {copied ? <Check size={16} aria-hidden="true" /> : <Copy size={16} aria-hidden="true" />}
      <span role="status" className="sr-only">
        {copied ? `${label} másolva` : ""}
      </span>
    </button>
  );
}
