"use client";

import Link from "next/link";
import { usePathname } from "next/navigation";
import clsx from "clsx";
import { navItems } from "@/content/site";

export function DesktopNav() {
  const pathname = usePathname();

  return (
    <nav aria-label="Elsődleges navigáció">
      <ul className="flex items-center gap-1">
        {navItems.map((item) => {
          const isCurrent = pathname === item.href;

          return (
            <li key={item.href}>
              <Link
                href={item.href}
                aria-current={isCurrent ? "page" : undefined}
                className={clsx(
                  "inline-flex min-h-10 items-center rounded-xl px-3 text-sm font-semibold transition-colors duration-200",
                  isCurrent ? "bg-brand/8 text-brand" : "text-ink-muted hover:bg-slate-100 hover:text-ink",
                )}
              >
                {item.label}
              </Link>
            </li>
          );
        })}
      </ul>
    </nav>
  );
}
