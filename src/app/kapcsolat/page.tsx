import type { Metadata } from "next";
import { Clock3, Mail, MapPin, Phone } from "lucide-react";
import clsx from "clsx";
import { CopyButton } from "@/components/contact/CopyButton";
import { MapEmbed } from "@/components/contact/MapEmbed";
import { OpeningStatusBadge } from "@/components/contact/OpeningStatusBadge";
import { QuoteForm } from "@/components/contact/QuoteForm";
import { OpeningHoursList } from "@/components/OpeningHours";
import { JsonLd } from "@/components/seo/JsonLd";
import { ContactItem, Panel } from "@/components/ui/Card";
import { PageShell } from "@/components/ui/Container";
import { PageHeader, SectionHeading } from "@/components/ui/Heading";
import { pages } from "@/content/pages";
import { company, managers } from "@/content/site";
import { createPageJsonLd, createPageMetadata, organizationId, siteName } from "@/lib/seo";

const { title, description, path } = pages.contact;

export const metadata: Metadata = createPageMetadata({
  title,
  description,
  path,
  keywords: [
    "Hajdú Közmű Kft kapcsolat",
    "Hajdu kozmu kapcsolat",
    "Csikós utca 13-15",
    "közműépítés ajánlatkérés",
    "fagymentes kerti csap ajánlatkérés",
  ],
});

const contactLink =
  "inline-flex min-h-8 max-w-full items-center text-sm font-bold break-all text-ink-muted transition-colors duration-200 hover:text-brand";

export default function KapcsolatPage() {
  return (
    <PageShell>
      <JsonLd
        data={createPageJsonLd({
          type: "ContactPage",
          path,
          name: `${title} | ${siteName}`,
          description,
          breadcrumb: "Kapcsolat",
          page: { mainEntity: { "@id": organizationId } },
        })}
      />
      <PageHeader
        title="Kapcsolat"
        description="Online ajánlatkérés, közvetlen ügyvezetői elérhetőségek, nyitvatartás és telephelyünk térképpel."
      />

      <Panel id="ajanlatkeres" aria-labelledby="quote-form-title" className="mb-10 sm:mb-12">
        <SectionHeading
          id="quote-form-title"
          size="md"
          eyebrow="Gyors online megkeresés"
          title="Ajánlatkérés és szakmai egyeztetés"
          description="Adja meg a legfontosabb részleteket közműépítési projektjéről vagy a fagymentes kerti csap termékekről, ügyvezetőink közvetlenül válaszolnak."
          className="mb-8"
        />
        <QuoteForm />
      </Panel>

      <div className="grid grid-cols-1 gap-8 xl:grid-cols-3">
        <Panel aria-labelledby="main-contacts-title">
          <SectionHeading id="main-contacts-title" size="sm" title="Fő elérhetőségek" />
          <address className="mt-5 not-italic">
            <ul className="space-y-3">
              <li>
                <ContactItem
                  icon={Mail}
                  label="E-mail"
                  value={company.email}
                  href={`mailto:${company.email}`}
                  action={<CopyButton value={company.email} label="E-mail-cím" />}
                />
              </li>
              <li>
                <ContactItem
                  icon={Phone}
                  label="Telefon"
                  value={company.phone.display}
                  href={company.phone.href}
                  action={<CopyButton value={company.phone.display} label="Telefonszám" />}
                />
              </li>
              <li>
                <ContactItem
                  icon={MapPin}
                  label="Telephely"
                  value={company.address.full}
                  action={<CopyButton value={company.address.full} label="Telephely címe" />}
                />
              </li>
            </ul>
          </address>

          <div className="card mt-6 p-5">
            {/* The heading's top margin puts the chip beside it like a superscript, or below it when both do not fit. */}
            <div className="-mt-1.5 flex flex-wrap items-start gap-x-1 gap-y-1.5">
              <h3 className="label-caps mt-1.5 flex items-center gap-2">
                <Clock3 size={14} className="text-brand" aria-hidden="true" />
                Nyitvatartás
              </h3>
              <OpeningStatusBadge />
            </div>
            <OpeningHoursList className="mt-6" />
          </div>
        </Panel>

        <Panel aria-labelledby="map-title" className="xl:col-span-2">
          <SectionHeading id="map-title" size="sm" title="Térkép és útvonal" className="mb-4 sm:mb-5" />
          <div className="overflow-hidden rounded-2xl border border-line bg-canvas">
            <MapEmbed
              title={`${company.name} térkép`}
              src={company.mapEmbedUrl}
              className="h-80 w-full sm:h-100 lg:h-125"
            />
          </div>
        </Panel>
      </div>

      <Panel aria-labelledby="managers-title" className="mt-10 sm:mt-12">
        <SectionHeading id="managers-title" size="sm" title="Ügyvezetés közvetlen elérhetőségei" />
        <ul className="mt-6 grid grid-cols-1 gap-4 md:grid-cols-2">
          {managers.map((manager, index) => (
            <li
              key={manager.email}
              className={clsx("card border-l-4 p-5", index === 0 ? "border-l-brand" : "border-l-line")}
            >
              <h3 className="text-base font-black text-ink sm:text-lg">{manager.name}</h3>
              <address className="mt-3 flex flex-col items-start gap-1 not-italic">
                <a href={`mailto:${manager.email}`} className={contactLink}>
                  {manager.email}
                </a>{" "}
                <a href={manager.phone.href} className={contactLink}>
                  {manager.phone.display}
                </a>
              </address>
            </li>
          ))}
        </ul>
      </Panel>
    </PageShell>
  );
}
