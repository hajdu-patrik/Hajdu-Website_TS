import type { Metadata } from "next";
import { ProductCard } from "@/components/products/ProductCard";
import { JsonLd } from "@/components/seo/JsonLd";
import { PageShell } from "@/components/ui/Container";
import { PageHeader } from "@/components/ui/Heading";
import { pages } from "@/content/pages";
import { products } from "@/content/products";
import { absoluteUrl, createPageJsonLd, createPageMetadata, ogImages, siteName } from "@/lib/seo";

const { title, description, path } = pages.products;

export const metadata: Metadata = createPageMetadata({
  title,
  description,
  path,
  ogImage: ogImages.products,
  keywords: [
    "fagymentes kerti csap ár nélkül",
    "fagymentes kerti csap ajánlatkérés",
    "hajdu.hu termékek",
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
      description: product.description,
      image: absoluteUrl(product.image),
      url: `${absoluteUrl(path)}#${product.id}`,
      inLanguage: "hu-HU",
    })),
  ],
});

export default function TermekekPage() {
  return (
    <PageShell>
      <JsonLd data={jsonLd} />
      <PageHeader
        title="Termékeink"
        description="Prémium minőségű alkatrészek és berendezések a vízellátás szolgálatában."
      />
      <div className="product-grid grid grid-cols-1 gap-8 lg:grid-cols-2 xl:gap-12">
        {products.map((product, index) => (
          <ProductCard key={product.id} product={product} isLcp={index === 0} />
        ))}
      </div>
    </PageShell>
  );
}
