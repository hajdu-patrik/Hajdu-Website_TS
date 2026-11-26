import type { Metadata } from "next";
import { CircleQuestionMark } from "lucide-react";
import { JsonLd } from "@/components/seo/JsonLd";
import { FeatureCard } from "@/components/ui/Card";
import { PageShell } from "@/components/ui/Container";
import { PageHeader } from "@/components/ui/Heading";
import { accentAt } from "@/components/ui/accents";
import { faqItems } from "@/content/faq";
import { pages } from "@/content/pages";
import { createPageJsonLd, createPageMetadata, siteName } from "@/lib/seo";

const { title, description, path } = pages.faq;

export const metadata: Metadata = createPageMetadata({
  title,
  description,
  path,
  keywords: ["gyakori kérdések hajdu", "hajdú közmű gyik", "közműépítés kérdések", "fagymentes kerti csap gyik"],
});

const jsonLd = createPageJsonLd({
  type: "FAQPage",
  path,
  name: `${title} | ${siteName}`,
  description,
  breadcrumb: "Gyakori kérdések",
  page: {
    mainEntity: faqItems.map((item) => ({
      "@type": "Question",
      name: item.question,
      inLanguage: "hu-HU",
      acceptedAnswer: { "@type": "Answer", text: item.answer, inLanguage: "hu-HU" },
    })),
  },
});

export default function GyakoriKerdesekPage() {
  return (
    <PageShell>
      <JsonLd data={jsonLd} />
      <PageHeader
        title="Gyakori kérdések"
        description="A legfontosabb tudnivalók cégünkről, tapasztalatunkról és a leggyakoribb keresésekről."
      />
      <div className="space-y-5">
        {faqItems.map((item, index) => (
          <FeatureCard
            key={item.question}
            icon={CircleQuestionMark}
            accent={accentAt(index)}
            title={item.question}
            titleAs="h2"
            size="lg"
          >
            <p>{item.answer}</p>
          </FeatureCard>
        ))}
      </div>
    </PageShell>
  );
}
