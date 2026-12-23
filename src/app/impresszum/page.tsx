import type { Metadata } from "next";
import Link from "next/link";
import { Building2, Server } from "lucide-react";
import { JsonLd } from "@/components/seo/JsonLd";
import { IconBadge, Panel } from "@/components/ui/Card";
import { PageShell } from "@/components/ui/Container";
import { PageHeader, SectionHeading } from "@/components/ui/Heading";
import { pages } from "@/content/pages";
import { company, managers } from "@/content/site";
import { createPageJsonLd, createPageMetadata, organizationId, siteName } from "@/lib/seo";

const { title, description, path } = pages.imprint;

export const metadata: Metadata = createPageMetadata({
  title,
  description,
  path,
  keywords: ["Hajdú Közmű Kft impresszum", "Hajdú Közmű cégadatok", company.taxNumber, company.registrationNumber],
});

type InfoRow = Readonly<{ label: string; value: string }>;

const companyRows: readonly InfoRow[] = [
  { label: "Teljes cégnév", value: company.legalName },
  { label: "Rövidített név", value: company.name },
  { label: "Székhely és telephely", value: company.address.full },
  { label: "Cégjegyzékszám", value: company.registrationNumber },
  { label: "Nyilvántartó bíróság", value: company.registryCourt },
  { label: "Adószám", value: company.taxNumber },
  { label: "Képviseletre jogosultak", value: managers.map((m) => `${m.name} (ügyvezető)`).join(", ") },
  { label: "Központi e-mail", value: company.email },
  { label: "Központi telefon", value: company.phone.display },
];

const hostingRows: readonly InfoRow[] = [
  { label: "Tárhelyszolgáltató neve", value: company.hosting.name },
  { label: "Székhelye", value: company.hosting.address },
  { label: "Weboldala", value: company.hosting.url },
];

function InfoTable({ rows }: Readonly<{ rows: readonly InfoRow[] }>) {
  return (
    <dl className="divide-y divide-line text-sm sm:text-[0.9375rem]">
      {rows.map((row) => (
        <div key={row.label} className="grid grid-cols-1 gap-1 py-3.5 first:pt-0 last:pb-0 sm:grid-cols-3 sm:gap-4">
          <dt className="font-semibold text-ink-subtle">{row.label}</dt>
          <dd className="font-bold break-words text-ink sm:col-span-2">{row.value}</dd>
        </div>
      ))}
    </dl>
  );
}

export default function ImpresszumPage() {
  return (
    <PageShell>
      <JsonLd
        data={createPageJsonLd({
          path,
          name: `${title} | ${siteName}`,
          description,
          breadcrumb: "Impresszum",
          page: { mainEntity: { "@id": organizationId } },
        })}
      />
      <PageHeader
        title="Impresszum"
        description="A hajdu.hu weboldal üzemeltetőjének és tárhelyszolgáltatójának hivatalos adatai."
      />

      <div className="space-y-10 sm:space-y-12">
        <Panel aria-labelledby="operator-title">
          <div className="mb-6 flex flex-col items-start gap-3 xs:flex-row xs:items-center">
            <IconBadge icon={Building2} size="sm" />
            <SectionHeading id="operator-title" size="sm" title="Szolgáltató (üzemeltető) adatai" />
          </div>
          <InfoTable rows={companyRows} />
        </Panel>

        <Panel aria-labelledby="hosting-title">
          <div className="mb-6 flex flex-col items-start gap-3 xs:flex-row xs:items-center">
            <IconBadge icon={Server} accent="cyan" size="sm" />
            <SectionHeading id="hosting-title" size="sm" title="Tárhelyszolgáltató adatai" />
          </div>
          <InfoTable rows={hostingRows} />
        </Panel>

        <Panel aria-labelledby="legal-notice-title">
          <SectionHeading id="legal-notice-title" size="sm" title="Szerzői jogok és adatvédelem" className="mb-4" />
          <p className="text-sm leading-relaxed text-ink-muted sm:text-[0.9375rem]">
            A weboldalon megjelenő minden szöveg, referenciafotó, grafikai elem és logó a {company.name} tulajdonát
            képezi, azok engedély nélküli másolása vagy kereskedelmi felhasználása tilos. A személyes adatok kezeléséről
            részletesen az{" "}
            <Link href="/adatkezeles" className="link-inline">
              Adatkezelési tájékoztató
            </Link>{" "}
            oldalon olvashat.
          </p>
        </Panel>
      </div>
    </PageShell>
  );
}
