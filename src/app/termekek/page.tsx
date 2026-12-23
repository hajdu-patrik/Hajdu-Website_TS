import type { Metadata } from "next";
import { Award, CircleQuestionMark, Snowflake } from "lucide-react";
import { ProductCard } from "@/components/products/ProductCard";
import { JsonLd } from "@/components/seo/JsonLd";
import { FeatureCard, IconBadge, Panel } from "@/components/ui/Card";
import { PageShell } from "@/components/ui/Container";
import { PageHeader, SectionHeading } from "@/components/ui/Heading";
import { accentAt } from "@/components/ui/accents";
import { pages } from "@/content/pages";
import { frostFreeSteps, productFaqs, products } from "@/content/products";
import { absoluteUrl, createFaqEntities, createPageJsonLd, createPageMetadata, ogImages, siteName } from "@/lib/seo";

const { title, description, path } = pages.products;

export const metadata: Metadata = createPageMetadata({
  title,
  description,
  path,
  ogImage: ogImages.products,
  keywords: [
    "Clayton Mark fagymentes kerti csap",
    "fagymentes kerti csap",
    "téli kerti csap",
    "fagyálló kerti csap",
    "fagymentes kerti csap ajánlatkérés",
    "fagymenteskerticsap.hu",
    "kézi szivattyú",
  ],
});

// Real data only: the products carry no offer, price or rating because the site publishes none.
const jsonLd = createPageJsonLd({
  type: "CollectionPage",
  path,
  name: `${title} | ${siteName}`,
  description,
  breadcrumb: "Termékek",
  nodes: [
    {
      "@type": "ItemList",
      "@id": `${absoluteUrl(path)}#products`,
      name: "Fagymentes kerti csap és vízellátási termékek",
      numberOfItems: products.length,
      itemListElement: products.map((product, index) => ({
        "@type": "ListItem",
        position: index + 1,
        item: { "@id": `${absoluteUrl(path)}#${product.id}` },
      })),
    },
    ...products.map((product) => ({
      "@type": "Product",
      "@id": `${absoluteUrl(path)}#${product.id}`,
      name: product.title,
      ...(product.brand ? { brand: { "@type": "Brand", name: "Clayton Mark" } } : {}),
      description: product.description,
      image: absoluteUrl(product.image),
      url: `${absoluteUrl(path)}#${product.id}`,
    })),
    { "@type": "FAQPage", "@id": `${absoluteUrl(path)}#faq`, mainEntity: createFaqEntities(productFaqs) },
  ],
});

export default function TermekekPage() {
  return (
    <PageShell>
      <JsonLd data={jsonLd} />
      <PageHeader
        title="Termékeink"
        description="Kizárólagos hazai forgalmazóként kínáljuk az amerikai Clayton Mark egész évben használható fagymentes kerti csapjait és megbízható manuális kézi szivattyúkat."
      />

      <Panel aria-labelledby="exclusive-banner-title" className="mb-10 sm:mb-12">
        <div className="flex flex-col items-start gap-4 sm:flex-row sm:items-center sm:gap-6">
          <IconBadge icon={Award} tone="solid" size="lg" />
          <div>
            <SectionHeading
              id="exclusive-banner-title"
              size="sm"
              eyebrow="Kizárólagos magyarországi forgalmazás"
              title="Eredeti amerikai Clayton Mark minőség, közműépítő szakmai háttérrel"
            />
            <p className="mt-2 text-sm leading-relaxed text-ink-muted sm:text-[0.9375rem]">
              Több mint két évtizedes vízellátási kivitelezői tapasztalattal segítünk a megfelelő típus és beépítési
              mélység kiválasztásában, közvetlen ügyvezetői egyeztetéssel és gyors ajánlatadással.
            </p>
          </div>
        </div>
      </Panel>

      <div className="product-grid grid grid-cols-1 gap-8 lg:grid-cols-2 xl:gap-12">
        {products.map((product, index) => (
          <ProductCard key={product.id} product={product} isLcp={index === 0} />
        ))}
      </div>

      <Panel aria-labelledby="how-it-works-title" className="mt-10 sm:mt-12">
        <div className="mb-8 flex items-start gap-4">
          <IconBadge icon={Snowflake} accent="cyan" size="md" />
          <SectionHeading
            id="how-it-works-title"
            size="md"
            eyebrow="Működési elv"
            title="Hogyan marad fagymentes a csap télen is?"
            description="A titok a fagyhatár alatti szelep és az automatikus leürülés kombinációja, így nem marad felszíni víz, ami megfagyhatna."
          />
        </div>

        <ol className="grid grid-cols-1 gap-5 md:grid-cols-3">
          {frostFreeSteps.map((item) => (
            <li key={item.step} className="card-inset p-5 sm:p-6">
              <span className="inline-flex size-8 items-center justify-center rounded-full bg-brand text-sm font-black text-white tabular-nums">
                {Number(item.step)}
              </span>
              <h3 className="mt-4 text-base font-black text-ink sm:text-lg">{item.title}</h3>
              <p className="mt-2 text-sm leading-relaxed text-ink-muted">{item.description}</p>
            </li>
          ))}
        </ol>
      </Panel>

      <section aria-labelledby="product-faq-title" className="mt-10 sm:mt-12">
        <SectionHeading
          id="product-faq-title"
          size="md"
          eyebrow="Vásárlói tudnivalók"
          title="Gyakori kérdések a termékekről"
          className="mb-8"
        />
        <div className="grid grid-cols-1 gap-5 md:grid-cols-2">
          {productFaqs.map((item, index) => (
            <FeatureCard
              key={item.question}
              icon={CircleQuestionMark}
              accent={accentAt(index)}
              title={item.question}
              titleAs="h3"
              size="lg"
            >
              <p>{item.answer}</p>
            </FeatureCard>
          ))}
        </div>
      </section>
    </PageShell>
  );
}
