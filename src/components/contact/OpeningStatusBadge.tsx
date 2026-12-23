"use client";

import { useEffect, useState } from "react";
import clsx from "clsx";
import { isHungarianHoliday } from "@/lib/holidays";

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
    year: "numeric",
    month: "numeric",
    day: "numeric",
    weekday: "short",
    hour: "2-digit",
    minute: "2-digit",
    hour12: false,
  }).formatToParts(now);

  const weekday = parts.find((p) => p.type === "weekday")?.value ?? "Mon";
  const numberOf = (type: Intl.DateTimeFormatPartTypes) => Number(parts.find((p) => p.type === type)?.value ?? "0");
  const hour = numberOf("hour");
  const minute = numberOf("minute");

  if (isHungarianHoliday(numberOf("year"), numberOf("month"), numberOf("day"))) {
    return { isOpen: false, label: "Ünnepnap, zárva" };
  }

  const day = DAY_INDEX[weekday] ?? 0;
  const minutesOfDay = hour * 60 + minute;
  const openAt = 7 * 60;

  if (day >= 1 && day <= 4) {
    const closeAt = 16 * 60;
    if (minutesOfDay >= openAt && minutesOfDay < closeAt) {
      return { isOpen: true, label: "Nyitva 16:00-ig" };
    }
    return { isOpen: false, label: "Zárva" };
  }

  if (day === 5) {
    const closeAt = 15 * 60;
    if (minutesOfDay >= openAt && minutesOfDay < closeAt) {
      return { isOpen: true, label: "Nyitva 15:00-ig" };
    }
    return { isOpen: false, label: "Zárva" };
  }

  return { isOpen: false, label: "Zárva" };
}

/**
 * A small live open/closed chip calculated in Europe/Budapest time without SSR hydration mismatch.
 * The label stays short and never wraps, so it can sit beside a heading like a superscript.
 */
export function OpeningStatusBadge() {
  const [status, setStatus] = useState<Status | null>(null);

  useEffect(() => {
    const update = () => setStatus(computeBudapestStatus(new Date()));
    update();
    const timer = window.setInterval(update, 60_000);
    return () => window.clearInterval(timer);
  }, []);

  return (
    <span role="status" className="inline-flex">
      {status ? (
        <span
          className={clsx(
            "inline-flex shrink-0 items-center gap-1 rounded-full border px-1.5 py-px text-[10px] leading-3.5 font-bold whitespace-nowrap",
            status.isOpen
              ? "border-emerald-500/35 bg-emerald-500/10 text-emerald-700"
              : "border-red-500/35 bg-red-500/10 text-red-700",
          )}
        >
          <span aria-hidden="true" className={clsx("size-1.5 rounded-full", status.isOpen ? "bg-emerald-500" : "bg-red-500")} />
          {status.label}
        </span>
      ) : null}
    </span>
  );
}
