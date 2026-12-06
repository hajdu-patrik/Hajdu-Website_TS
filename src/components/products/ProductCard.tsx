import Image from "next/image";
import { ArrowRight, Award, Mail } from "lucide-react";
import { Button } from "@/components/ui/Button";
import { CheckList } from "@/components/ui/Card";
import type { Product } from "@/content/products";
import { quoteEmail } from "@/content/site";

type ProductCardProps = Readonly<{
  product: Product;
  /** The first card's photo is the page's largest above-the-fold image. */
  isLcp?: boolean;
}>;

/** Must sit inside a `.product-grid`, which highlights the featured card (see globals.css). */
export function ProductCard({ product, isLcp = false }: ProductCardProps) {
  const titleId = `${product.id}-title`;

  return (
    <section
      id={product.id}
      aria-labelledby={titleId}
      className="product-card group mx-auto flex h-full w-full max-w-xl flex-col rounded-3xl border bg-white p-3 shadow-xs transition duration-300 sm:p-4 lg:max-w-none"
    >
      <div className="relative mb-6 h-72 shrink-0 overflow-hidden rounded-2xl bg-canvas sm:mb-8 sm:h-96 lg:h-112">
        <Image
          src={product.image}
          alt={product.alt}
          fill
          sizes="(min-width: 640px) 544px, 100vw"
          loading={isLcp ? "eager" : "lazy"}
          fetchPriority={isLcp ? "high" : undefined}
          className="object-contain p-4 transition-transform duration-700 group-focus-within:scale-102 group-hover:scale-102 sm:p-6"
        />
        {product.brand ? (
          <span className="absolute top-4 left-4 inline-flex items-center gap-1.5 rounded-full border border-brand/20 bg-white px-3.5 py-1.5 text-xs font-black tracking-label text-brand uppercase shadow-xs">
            <Award size={14} aria-hidden="true" />
            {product.brand}
          </span>
        ) : null}
      </div>

      <div className="flex grow flex-col px-2 pb-2 text-center sm:px-6 sm:pb-6">
        <p className="eyebrow">{product.kicker}</p>
        <h2 id={titleId} className="mt-2 mb-3 text-xl leading-tight font-black tracking-tight text-ink uppercase sm:text-2xl">
          {product.title}
        </h2>
        <p className="lead mb-6 sm:mb-7">{product.description}</p>

        <CheckList items={product.features} className="mb-7" />

        <div className="card-inset mb-8 p-4 text-left">
          <h3 className="label-caps mb-3">Műszaki és forgalmazási adatok</h3>
          <dl className="divide-y divide-line text-sm">
            {product.specs.map((spec) => (
              <div key={spec.label} className="flex flex-col gap-0.5 py-2 first:pt-0 last:pb-0 sm:flex-row sm:justify-between sm:gap-4">
                <dt className="shrink-0 font-semibold text-ink-subtle">{spec.label}</dt>
                <dd className="font-bold text-ink sm:text-right">{spec.value}</dd>
              </div>
            ))}
          </dl>
        </div>

        <div className="mt-auto space-y-3">
          <Button
            size="lg"
            fullWidth
            href={`/kapcsolat?termek=${encodeURIComponent(product.id)}#ajanlatkeres`}
          >
            Online ajánlatot kérek
            <ArrowRight size={18} />
            <span className="sr-only">: {product.title}</span>
          </Button>
          <a
            href={`mailto:${quoteEmail}?subject=${encodeURIComponent(product.emailSubject)}`}
            className="inline-flex min-h-10 items-center justify-center gap-2 text-xs font-bold text-ink-subtle transition-colors hover:text-brand"
          >
            <Mail size={14} aria-hidden="true" />
            Vagy e-mailben közvetlenül: {quoteEmail}
          </a>
        </div>
      </div>
    </section>
  );
}
