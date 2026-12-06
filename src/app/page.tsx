import type { Metadata } from "next";
import { CompanyShowcase } from "@/components/home/CompanyShowcase";
import { ContactCta } from "@/components/home/ContactCta";
import { HomeHero } from "@/components/home/HomeHero";
import { JsonLd } from "@/components/seo/JsonLd";
import { Container } from "@/components/ui/Container";
import { SectionHeading } from "@/components/ui/Heading";
import { PhotoGrid } from "@/components/ui/PhotoGrid";
import { advantages, mainClients, suppliers } from "@/content/home";
import { projectPhotos } from "@/content/media";
import { pages } from "@/content/pages";
import { createPageJsonLd, createPageMetadata, ogImages } from "@/lib/seo";

const { title, description, path } = pages.home;

export const metadata: Metadata = createPageMetadata({
  title,
  absoluteTitle: true,
  description,
  path,
  ogImage: ogImages.home,
  keywords: [
    "fagymentes kerti csap hajdu",
    "hajdu.hu",
    "fagymenteskerticsap.hu",
    "Hajdú Közmű Kft.",
    "közműépítés Budapest",
    "csatornázás Budapest",
  ],
});

export default function HomePage() {
  return (
    <>
      <JsonLd data={createPageJsonLd({ path, name: title, description })} />
      <HomeHero advantages={advantages} />
      <CompanyShowcase id="suppliers-title" title="Főbb beszállítóink" companies={suppliers} duration={48} />

      <div className="bg-canvas">
        <section id="referenciak" aria-labelledby="projects-title" className="py-16 sm:py-28">
          <Container>
            <SectionHeading
              id="projects-title"
              title="Legutóbbi projektek"
              description="Közműépítés, csatornázás és vízellátási munkáinkból adunk rövid betekintést."
              align="center"
              className="mb-12 sm:mb-16"
            />
            <PhotoGrid photos={projectPhotos} layout="tiles" />
          </Container>
        </section>

        <ContactCta />
      </div>

      <CompanyShowcase id="clients-title" title="Főbb megrendelőink" companies={mainClients} duration={68} />
    </>
  );
}
