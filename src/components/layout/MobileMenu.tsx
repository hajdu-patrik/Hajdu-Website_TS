"use client";

import { useEffect, useRef, useState, type MouseEvent, type ReactNode } from "react";
import Link from "next/link";
import { usePathname } from "next/navigation";
import clsx from "clsx";
import { ChevronRight, Mail, Menu, Phone, X } from "lucide-react";
import { Button } from "@/components/ui/Button";
import { company, navItems } from "@/content/site";

const DESKTOP_QUERY = "(min-width: 1024px)";

type MobileMenuProps = Readonly<{
  logo: ReactNode;
}>;

/**
 * Full-screen navigation for small screens, built on a modal <dialog>: the browser traps focus,
 * closes it on Escape and returns focus to the toggle button.
 */
export function MobileMenu({ logo }: MobileMenuProps) {
  const dialogRef = useRef<HTMLDialogElement>(null);
  const closeButtonRef = useRef<HTMLButtonElement>(null);
  const [isOpen, setIsOpen] = useState(false);
  const pathname = usePathname();

  useEffect(() => {
    dialogRef.current?.close();
  }, [pathname]);

  useEffect(() => {
    const desktop = globalThis.matchMedia(DESKTOP_QUERY);
    const closeOnDesktop = (event: MediaQueryListEvent) => {
      if (event.matches) dialogRef.current?.close();
    };

    desktop.addEventListener("change", closeOnDesktop);
    return () => desktop.removeEventListener("change", closeOnDesktop);
  }, []);

  const open = () => {
    dialogRef.current?.showModal();
    closeButtonRef.current?.focus();
    setIsOpen(true);
  };

  const close = () => dialogRef.current?.close();

  // A link to the page that is already open does not change the pathname, so close explicitly.
  const closeOnLinkClick = (event: MouseEvent<HTMLDialogElement>) => {
    if (event.target instanceof Element && event.target.closest("a")) close();
  };

  return (
    <>
      <button
        type="button"
        onClick={open}
        aria-haspopup="dialog"
        aria-expanded={isOpen}
        aria-controls="mobile-menu"
        aria-label="Mobil menü megnyitása"
        className="btn-icon lg:hidden"
      >
        <Menu size={22} />
      </button>

      <dialog
        id="mobile-menu"
        ref={dialogRef}
        aria-label="Mobil menü"
        onClose={() => setIsOpen(false)}
        onClick={closeOnLinkClick}
        className={clsx(
          "m-0 size-full max-h-none max-w-none overflow-y-auto bg-white text-ink open:flex open:flex-col lg:hidden",
          "-translate-y-3 opacity-0 transition-[opacity,translate,overlay,display] transition-discrete duration-300 ease-out",
          "open:translate-y-0 open:opacity-100 starting:open:-translate-y-3 starting:open:opacity-0",
        )}
      >
        <div className="flex h-16 shrink-0 items-center justify-between border-b border-line/80 px-4 sm:h-18 sm:px-6">
          {logo}
          <button
            ref={closeButtonRef}
            type="button"
            onClick={close}
            aria-label="Mobil menü bezárása"
            className="btn-icon"
          >
            <X size={22} />
          </button>
        </div>

        <nav aria-label="Elsődleges navigáció" className="px-4 pt-4 sm:px-6">
          <ul className="divide-y divide-line">
            {navItems.map((item) => {
              const isCurrent = pathname === item.href;

              return (
                <li key={item.href}>
                  <Link
                    href={item.href}
                    aria-current={isCurrent ? "page" : undefined}
                    className={clsx(
                      "flex min-h-14 items-center justify-between gap-4 text-lg font-black tracking-tight transition-colors duration-200",
                      isCurrent ? "text-brand" : "text-ink hover:text-brand",
                    )}
                  >
                    <span className="flex items-center gap-3">
                      <span
                        aria-hidden="true"
                        className={clsx("h-5 w-1 rounded-full", isCurrent ? "bg-brand" : "bg-transparent")}
                      />
                      {item.label}
                    </span>
                    <ChevronRight size={20} aria-hidden="true" className={isCurrent ? "text-brand" : "text-ink-subtle"} />
                  </Link>
                </li>
              );
            })}
          </ul>
        </nav>

        <div className="mt-auto space-y-3 border-t border-line bg-canvas px-4 pt-5 pb-[max(1.25rem,env(safe-area-inset-bottom))] sm:px-6">
          <div className="grid grid-cols-2 gap-3">
            <Button href={company.phone.href}>
              <Phone size={16} aria-hidden="true" />
              Hívás
            </Button>
            <Button variant="secondary" href="/kapcsolat#ajanlatkeres">
              <Mail size={16} aria-hidden="true" />
              Ajánlat
            </Button>
          </div>
          <p className="text-center text-xs text-ink-subtle">{company.address.full}</p>
        </div>
      </dialog>
    </>
  );
}
