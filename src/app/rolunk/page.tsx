import type { Metadata } from "next";
import { JsonLd } from "@/components/seo/JsonLd";
import { FeatureCard, Panel } from "@/components/ui/Card";
import { PageShell } from "@/components/ui/Container";
import { PageHeader, SectionHeading } from "@/components/ui/Heading";
import { PhotoGrid } from "@/components/ui/PhotoGrid";
import { accentAt } from "@/components/ui/accents";
import { activityGroups, type ActivityGroup } from "@/content/activities";
import { aboutPhotos, type Photo } from "@/content/media";
import { pages } from "@/content/pages";
import { createPageJsonLd, createPageMetadata, ogImages, organizationId, siteName } from "@/lib/seo";

const about = pages.about;

const galleryDescription =
  "Referenciaképeink a Hajdú Közmű Kft. mindennapi munkáját mutatják be a közműépítés, csatornázás, vízellátás és helyreállítás területeiről.";

export const metadata: Metadata = createPageMetadata({
  title: about.title,
  description: about.description,
  path: about.path,
  ogImage: ogImages.about,
  keywords: ["Hajdú Közmű Kft rólunk", "Hajdu közmű referencia", "közműépítés referencia", "csatornázás referenciák"],
});

function ActivityGroupSection({ group, offset }: Readonly<{ group: ActivityGroup; offset: number }>) {
  return (
    <section aria-labelledby={`${group.id}-title`} className="mt-10 first:mt-0 sm:mt-12">
      <div className="mb-5">
        <p className="eyebrow">{group.eyebrow}</p>
        <h3 id={`${group.id}-title`} className="mt-1 text-xl font-black tracking-tight text-ink uppercase sm:text-2xl">
          {group.title}
        </h3>
      </div>
      <ul className="grid grid-cols-1 gap-4 md:grid-cols-2 lg:grid-cols-3">
        {group.items.map((item, index) => (
          <FeatureCard key={item.text} as="li" icon={item.icon} accent={accentAt(offset + index)} title={item.text} />
        ))}
      </ul>
    </section>
  );
}

function GalleryPanel({ id, title, photos }: Readonly<{ id: string; title: string; photos: readonly Photo[] }>) {
  return (
    <Panel aria-labelledby={id} className="mt-10 sm:mt-12">
      <SectionHeading as="h3" id={id} size="md" title={title} description={galleryDescription} className="mb-6" />
      <PhotoGrid photos={photos} layout="framed" />
    </Panel>
  );
}

export default function RolunkPage() {
  const firstHalf = activityGroups.slice(0, 2);
  const secondHalf = activityGroups.slice(2);

  return (
    <PageShell>
      <JsonLd
        data={createPageJsonLd({
          type: "AboutPage",
          path: about.path,
          name: `${about.title} | ${siteName}`,
          description: about.description,
          breadcrumb: "Rólunk",
          page: { mainEntity: { "@id": organizationId } },
        })}
      />
      <PageHeader
        title="Rólunk"
        description="Vállalkozásunk 2004-ben alakult. Alapítóink Budapest ivóvízellátásában és csatornázásában szereztek több évtizedes szakmai tapasztalatot."
      />

      <section aria-labelledby="activities-title">
        <SectionHeading
          id="activities-title"
          title="Tevékenységi körünk"
          description="Szakterületeinket négy fő műszaki területre bontva mutatjuk be, referenciafotókkal kiegészítve."
          className="mb-10"
        />

        {firstHalf.map((group, idx) => (
          <ActivityGroupSection key={group.id} group={group} offset={idx * 2} />
        ))}

        <GalleryPanel id="gallery-title" title="Fotóválogatás munkáinkról" photos={aboutPhotos.slice(0, 3)} />

        {secondHalf.map((group, idx) => (
          <ActivityGroupSection key={group.id} group={group} offset={(idx + 2) * 2} />
        ))}

        <GalleryPanel id="more-gallery-title" title="További referenciaképek" photos={aboutPhotos.slice(3)} />
      </section>
    </PageShell>
  );
}
