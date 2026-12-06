import type { Metadata } from "next";
import Link from "next/link";
import { JsonLd } from "@/components/seo/JsonLd";
import { Panel } from "@/components/ui/Card";
import { PageShell } from "@/components/ui/Container";
import { PageHeader, SectionHeading } from "@/components/ui/Heading";
import { pages } from "@/content/pages";
import { company } from "@/content/site";
import { createPageJsonLd, createPageMetadata, organizationId, siteName } from "@/lib/seo";

const { title, description, path } = pages.privacy;

export const metadata: Metadata = createPageMetadata({
  title,
  description,
  path,
  keywords: ["Hajdú Közmű Kft adatkezelés", "GDPR tájékoztató", "adatvédelem hajdu.hu"],
});

export default function AdatkezelesPage() {
  return (
    <PageShell>
      <JsonLd
        data={createPageJsonLd({
          path,
          name: `${title} | ${siteName}`,
          description,
          breadcrumb: "Adatkezelési tájékoztató",
          page: { mainEntity: { "@id": organizationId } },
        })}
      />
      <PageHeader
        title="Adatkezelési tájékoztató"
        description="Átlátható tájékoztatás a hajdu.hu látogatása és az ajánlatkérés során kezelt adatokról az EU 2016/679 rendelete (GDPR) alapján."
      />

      <div className="space-y-6">
        <Panel aria-labelledby="controller-title">
          <SectionHeading id="controller-title" size="sm" title="1. Adatkezelő adatai" className="mb-4" />
          <div className="space-y-2 text-sm leading-relaxed text-ink-muted sm:text-base">
            <p>
              <strong className="text-ink">Adatkezelő:</strong> {company.legalName} ({company.name})
            </p>
            <p>
              <strong className="text-ink">Székhely:</strong> {company.address.full} ·{" "}
              <strong className="text-ink">Cégjegyzékszám:</strong> {company.registrationNumber} ·{" "}
              <strong className="text-ink">Adószám:</strong> {company.taxNumber}
            </p>
            <p>
              <strong className="text-ink">Elérhetőség:</strong>{" "}
              <a href={`mailto:${company.email}`} className="font-bold text-brand underline underline-offset-4">
                {company.email}
              </a>
              ,{" "}
              <a href={company.phone.href} className="font-bold text-brand underline underline-offset-4">
                {company.phone.display}
              </a>
            </p>
          </div>
        </Panel>

        <Panel aria-labelledby="contact-data-title">
          <SectionHeading
            id="contact-data-title"
            size="sm"
            title="2. Kapcsolatfelvétel és ajánlatkérés"
            className="mb-4"
          />
          <div className="space-y-3 text-sm leading-relaxed text-ink-muted sm:text-base">
            <p>
              A{" "}
              <Link href="/kapcsolat#ajanlatkeres" className="font-bold text-brand underline underline-offset-4">
                Kapcsolat
              </Link>{" "}
              oldalon található ajánlatkérő űrlap beküldésekor vagy közvetlen e-mailes megkeresés esetén az Ön által
              megadott adatokat (név, cég/szervezet, e-mail-cím, telefonszám, üzenet tartalma) kizárólag a megkeresés
              megválaszolása, szakmai egyeztetés és árajánlat készítése céljából kezeljük.
            </p>
            <p>
              <strong className="text-ink">Jogalap:</strong> az érintett hozzájárulása (GDPR 6. cikk (1) a) pont),
              illetve szerződéskötést megelőző lépések megtétele (GDPR 6. cikk (1) b) pont).
            </p>
            <p>
              <strong className="text-ink">Megőrzési idő:</strong> az egyeztetés lezárásáig, illetve hozzájárulás
              visszavonásáig; megrendelés vagy szerződés esetén a vonatkozó számviteli és polgári jogi előírások
              szerint.
            </p>
          </div>
        </Panel>

        <Panel aria-labelledby="tech-data-title">
          <SectionHeading
            id="tech-data-title"
            size="sm"
            title="3. Technikai működés, mérés és beágyazott térkép"
            className="mb-4"
          />
          <ul className="list-disc space-y-3 pl-5 text-sm leading-relaxed text-ink-muted sm:text-base">
            <li>
              <strong className="text-ink">Tárhely és üzemeltetés:</strong> a weboldalt a {company.hosting.name} (
              {company.hosting.address}) infrastruktúrája szolgálja ki.
            </li>
            <li>
              <strong className="text-ink">Süti nélküli látogatottság- és sebességmérés:</strong> az oldal a Vercel Web
              Analytics és Speed Insights szolgáltatásait használja a betöltési sebesség és a látogatottság összesített,
              sütik (cookie-k) elhelyezése nélküli mérésére. Marketing- vagy nyomkövető sütiket nem alkalmazunk.
            </li>
            <li>
              <strong className="text-ink">Google Térkép (kattintásra töltődik be):</strong> a Kapcsolat oldalon
              elhelyezett Google Térkép alapértelmezés szerint nem töltődik be automatikusan. Kizárólag az{" "}
              <em>„Interaktív térkép betöltése”</em> gombra kattintva létesít kapcsolatot a böngésző a Google LLC
              szervereivel.
            </li>
          </ul>
        </Panel>

        <Panel aria-labelledby="rights-title">
          <SectionHeading id="rights-title" size="sm" title="4. Az Ön jogai és jogorvoslat" className="mb-4" />
          <div className="space-y-3 text-sm leading-relaxed text-ink-muted sm:text-base">
            <p>
              Ön bármikor kérhet tájékoztatást a kezelt személyes adatairól, kérheti azok helyesbítését, törlését, az
              adatkezelés korlátozását, vagy visszavonhatja hozzájárulását a{" "}
              <a href={`mailto:${company.email}`} className="font-bold text-brand underline underline-offset-4">
                {company.email}
              </a>{" "}
              e-mail-címen.
            </p>
            <p>
              Jogainak megsértése esetén panasszal fordulhat a{" "}
              <strong className="text-ink">Nemzeti Adatvédelmi és Információszabadság Hatósághoz (NAIH)</strong> (1055
              Budapest, Falk Miksa utca 9-11.,{" "}
              <a
                href="https://naih.hu"
                target="_blank"
                rel="noopener noreferrer"
                className="font-bold text-brand underline underline-offset-4"
              >
                naih.hu
              </a>
              ), illetve bírósághoz fordulhat.
            </p>
          </div>
        </Panel>
      </div>
    </PageShell>
  );
}
