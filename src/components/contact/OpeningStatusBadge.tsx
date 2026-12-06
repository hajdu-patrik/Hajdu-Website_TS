"use client";

import { useEffect, useState } from "react";
import clsx from "clsx";

type Status = Readonly<{
  isOpen: boolean;
  label: string;
}>;

const DAY_INDEX: Record<string, number> = {
  Mon: 1,
  Tue: 2,
  Wed: 3,
  Thu: 4,
  Fri: 5,
  Sat: 6,
  Sun: 0,
};

function computeBudapestStatus(now: Date): Status {
  const parts = new Intl.DateTimeFormat("en-US", {
    timeZone: "Europe/Budapest",
    weekday: "short",
    hour: "2-digit",
    minute: "2-digit",
    hour12: false,
  }).formatToParts(now);

  const weekday = parts.find((p) => p.type === "weekday")?.value ?? "Mon";
  const hour = Number(parts.find((p) => p.type === "hour")?.value ?? "0");
  const minute = Number(parts.find((p) => p.type === "minute")?.value ?? "0");

  const day = DAY_INDEX[weekday] ?? 0;
  const minutesOfDay = hour * 60 + minute;
  const openAt = 7 * 60;

  if (day >= 1 && day <= 4) {
    const closeAt = 16 * 60;
    if (minutesOfDay >= openAt && minutesOfDay < closeAt) {
      return { isOpen: true, label: "Jelenleg nyitva · 16:00-ig" };
    }
    return { isOpen: false, label: "Jelenleg zárva" };
  }

  if (day === 5) {
    const closeAt = 15 * 60;
    if (minutesOfDay >= openAt && minutesOfDay < closeAt) {
      return { isOpen: true, label: "Jelenleg nyitva · 15:00-ig" };
    }
    return { isOpen: false, label: "Jelenleg zárva" };
  }

  return { isOpen: false, label: "Hétvégén zárva" };
}

/** Displays a live open/closed pill calculated in Europe/Budapest time without SSR hydration mismatch. */
export function OpeningStatusBadge() {
  const [status, setStatus] = useState<Status | null>(null);

  useEffect(() => {
    const update = () => setStatus(computeBudapestStatus(new Date()));
    update();
    const timer = window.setInterval(update, 60_000);
    return () => window.clearInterval(timer);
  }, []);

  if (!status) return null;

  return (
    <span
      className={clsx(
        "inline-flex items-center gap-1.5 rounded-full border px-3 py-1 text-xs font-bold",
        status.isOpen
          ? "border-emerald-500/35 bg-emerald-500/10 text-emerald-700"
          : "border-red-500/35 bg-red-500/10 text-red-700",
      )}
    >
      <span
        aria-hidden="true"
        className={clsx("size-2 rounded-full", status.isOpen ? "bg-emerald-500" : "bg-red-500")}
      />
      {status.label}
    </span>
  );
}
