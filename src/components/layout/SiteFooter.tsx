import Link from "next/link";
import clsx from "clsx";
import { FileText, Mail, MapPin, ShieldCheck, Users } from "lucide-react";
import type { ReactNode } from "react";
import { Facebook, Github, Linkedin } from "@/components/icons/BrandIcons";
import { ScrollToTop } from "@/components/layout/ScrollToTop";
import { OpeningHoursList } from "@/components/OpeningHours";
import { Button } from "@/components/ui/Button";
import { Container } from "@/components/ui/Container";
import { company, legalNavItems, managers, navItems, siteAuthor } from "@/content/site";

function ColumnTitle({ icon, children }: Readonly<{ icon: ReactNode; children: ReactNode }>) {
  return (
    <h3 className="label-caps flex items-center justify-center gap-2 md:justify-start">
      <span className="text-brand">{icon}</span>
      {children}
    </h3>
  );
}

const managerLink =
  "inline-flex min-h-6 max-w-full items-center py-1 text-xs break-all text-ink-muted transition-colors duration-200 hover:text-brand";

export function SiteFooter() {
  return (
    <footer aria-labelledby="footer-heading" className="border-t border-line bg-white pt-12 pb-8 sm:pt-16">
      <h2 id="footer-heading" className="sr-only">
        Lábléc és kapcsolati adatok
      </h2>

      <Container className="grid grid-cols-1 items-start gap-12 md:grid-cols-2 md:gap-10 lg:grid-cols-4 lg:gap-12">
        <div className="mx-auto w-full max-w-sm space-y-6 text-center md:text-left">
          <h3 className="text-2xl font-black tracking-tighter text-brand uppercase">{company.name}</h3>
          <p className="text-sm leading-relaxed text-ink-muted">
            Megbízható közműépítési megoldások több mint két évtizede. Ivóvíz, csatorna és mélyépítés mesterfokon.
          </p>
          <div className="flex justify-center gap-3 md:justify-start">
            <Button
              variant="icon"
              href={company.facebookUrl}
              target="_blank"
              rel="noopener noreferrer"
              aria-label="Kövessen minket Facebookon"
            >
              <Facebook size={20} />
            </Button>
            <Button variant="icon" href={`mailto:${company.email}`} aria-label="Írjon nekünk e-mailt">
              <Mail size={20} />
            </Button>
          </div>
        </div>

        <div className="mx-auto w-full max-w-sm space-y-6 text-center md:text-left lg:pl-6">
          <ColumnTitle icon={<MapPin size={14} />}>Telephelyünk</ColumnTitle>
          <address className="text-sm font-bold text-ink not-italic">
            {company.address.postalCode} {company.address.city}, <br /> {company.address.street}
          </address>
          <OpeningHoursList variant="compact" className="mx-auto w-full max-w-72 text-left md:mx-0" />
        </div>

        <div className="mx-auto w-full max-w-sm space-y-6 text-center md:text-left lg:pl-8">
          <ColumnTitle icon={<Users size={14} />}>Ügyvezetés</ColumnTitle>
          <ul className="mx-auto max-w-72 space-y-4 text-left md:mx-0">
            {managers.map((manager, index) => (
              <li
                key={manager.email}
                className={clsx("flex flex-col items-start border-l-2 pl-4", index === 0 ? "border-brand" : "border-slate-300")}
              >
                <p className="text-sm font-black text-ink">{manager.name}</p>
                <a href={`mailto:${manager.email}`} className={managerLink}>
                  {manager.email}
                </a>
                <a href={manager.phone.href} className={managerLink}>
                  {manager.phone.display}
                </a>
              </li>
            ))}
          </ul>
        </div>

        <div className="mx-auto w-full max-w-sm space-y-5 text-center md:text-left">
          <ColumnTitle icon={<FileText size={14} />}>Cégadatok és jog</ColumnTitle>
          <dl className="mx-auto max-w-72 space-y-2 text-left text-xs text-ink-muted md:mx-0">
            <div className="flex justify-between gap-3 border-b border-slate-100 pb-1.5">
              <dt>Adószám:</dt>
              <dd className="font-mono font-bold text-ink">{company.taxNumber}</dd>
            </div>
            <div className="flex justify-between gap-3 border-b border-slate-100 pb-1.5">
              <dt>Cégjegyzékszám:</dt>
              <dd className="font-mono font-bold text-ink">{company.registrationNumber}</dd>
            </div>
          </dl>
          <p className="mx-auto flex max-w-72 items-center gap-2 rounded-xl border border-line bg-slate-50 px-3 py-2 text-left text-xs font-bold text-ink-soft md:mx-0">
            <ShieldCheck size={15} className="shrink-0 text-brand" aria-hidden="true" />
            Fővárosi Vízművek &amp; FCSM minősített
          </p>
          <ul className="flex flex-wrap justify-center gap-x-5 gap-y-1 md:justify-start">
            {legalNavItems.map((item) => (
              <li key={item.href}>
                <Link
                  href={item.href}
                  className="inline-flex min-h-9 items-center text-xs font-bold text-ink-muted underline decoration-line underline-offset-4 transition-colors duration-200 hover:text-brand hover:decoration-brand"
                >
                  {item.label}
                </Link>
              </li>
            ))}
          </ul>
        </div>
      </Container>

      <Container className="mt-14 md:mt-16">
        <div className="flex flex-col items-center justify-between gap-5 border-t border-slate-100 pt-8 text-xs font-bold tracking-button text-ink-subtle uppercase md:flex-row md:gap-4">
          <div className="flex flex-col items-center gap-2 text-center md:items-start md:text-left">
            <p>
              &copy; {new Date().getFullYear()} {company.name}
            </p>
            <p className="flex flex-wrap items-center justify-center gap-2 text-[11px] font-semibold tracking-normal normal-case md:justify-start">
              <span>Készítette: {siteAuthor.name}</span>
              <span aria-hidden="true">·</span>
              <a
                href={siteAuthor.githubUrl}
                target="_blank"
                rel="noopener noreferrer"
                className="inline-flex items-center gap-1 transition-colors hover:text-brand"
              >
                <Github size={13} aria-hidden="true" />
                GitHub
              </a>
              <span aria-hidden="true">·</span>
              <a
                href={siteAuthor.linkedinUrl}
                target="_blank"
                rel="noopener noreferrer"
                className="inline-flex items-center gap-1 transition-colors hover:text-brand"
              >
                <Linkedin size={13} aria-hidden="true" />
                LinkedIn
              </a>
            </p>
          </div>
          <nav aria-label="Lábléc navigáció">
            <ul className="flex flex-wrap justify-center gap-x-5 sm:gap-x-6">
              {navItems.map((item) => (
                <li key={item.href}>
                  <Link
                    href={item.href}
                    className="inline-flex min-h-11 items-center transition-colors duration-200 hover:text-brand"
                  >
                    {item.label}
                  </Link>
                </li>
              ))}
            </ul>
          </nav>
        </div>
      </Container>

      <ScrollToTop />
    </footer>
  );
}
