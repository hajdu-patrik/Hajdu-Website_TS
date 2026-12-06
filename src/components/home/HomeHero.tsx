import Image from "next/image";
import Link from "next/link";
import { ArrowRight, CircleCheckBig, Droplets, ShieldCheck } from "lucide-react";
import { Button } from "@/components/ui/Button";
import { FeatureCard } from "@/components/ui/Card";
import { Container } from "@/components/ui/Container";
import { accentAt } from "@/components/ui/accents";
import type { TrustMetric } from "@/content/home";
import { projectPhotos } from "@/content/media";
import { company } from "@/content/site";

type HomeHeroProps = Readonly<{
  advantages: readonly string[];
  trustMetrics: readonly TrustMetric[];
}>;

export function HomeHero({ advantages, trustMetrics }: HomeHeroProps) {
  const heroPhoto = projectPhotos[0];

  return (
    <section aria-labelledby="home-hero-title" className="relative overflow-hidden pt-12 pb-16 sm:pt-20 sm:pb-28">
      <div
        aria-hidden="true"
        className="pointer-events-none absolute top-1/3 left-1/2 h-90 w-170 -translate-1/2 rounded-full bg-brand-cyan/10 blur-glow sm:h-125 sm:w-200"
      />

      <Container className="relative">
        <div className="grid grid-cols-1 items-center gap-10 lg:grid-cols-12 lg:gap-12">
          <div className="text-center lg:col-span-7 lg:text-left">
            <p className="eyebrow mb-4 sm:mb-5">Garantált elégedettség · {company.foundingYear} óta</p>
            <h1
              id="home-hero-title"
              className="mb-5 text-4xl leading-[1.02] font-black tracking-tighter text-ink sm:text-6xl lg:text-7xl"
            >
              {company.name}
            </h1>
            <p className="mx-auto max-w-2xl text-lg leading-relaxed font-light text-ink-muted sm:text-xl lg:mx-0">
              <span className="block">Minden projektet a megérdemelt tisztelettel kezelünk.</span>
              <span className="block font-semibold text-brand">Közműépítés mesterfokon.</span>
            </p>

            <div className="mt-8 flex flex-col items-center justify-center gap-3 sm:mt-10 sm:flex-row sm:gap-4 lg:justify-start">
              <Button size="lg" href="/kapcsolat#ajanlatkeres" className="w-full gap-3 sm:w-auto">
                Ajánlatot kérek
                <ArrowRight size={18} />
              </Button>
              <Button variant="secondary" size="lg" href="/termekek" className="w-full gap-3 sm:w-auto">
                <Droplets size={18} />
                Fagymentes kerti csap
              </Button>
            </div>

            <p className="mt-5 text-sm text-ink-subtle">
              Közműépítési referenciáink és tevékenységi körünk:{" "}
              <Link
                href="/rolunk"
                className="font-bold text-ink underline decoration-brand/40 underline-offset-4 transition-colors hover:text-brand"
              >
                Rólunk és szakterületeink
              </Link>
            </p>
          </div>

          <div className="lg:col-span-5">
            <div className="relative overflow-hidden rounded-4xl border border-line bg-white p-2.5 shadow-elevated">
              <div className="relative aspect-4/3 w-full overflow-hidden rounded-3xl bg-slate-200">
                <Image
                  src={heroPhoto.src}
                  alt={heroPhoto.alt}
                  fill
                  sizes="(min-width: 1024px) 460px, 100vw"
                  loading="eager"
                  fetchPriority="high"
                  className="object-cover"
                />
                <div
                  aria-hidden="true"
                  className="pointer-events-none absolute inset-x-0 bottom-0 h-28 bg-linear-to-t from-slate-950/75 via-slate-950/25 to-transparent"
                />
                <div className="absolute right-4 bottom-4 left-4 flex items-center gap-2.5 rounded-2xl border border-white/25 bg-slate-950/70 px-4 py-3 text-white backdrop-blur-md">
                  <ShieldCheck size={20} className="shrink-0 text-brand-cyan" />
                  <div className="min-w-0">
                    <p className="text-xs font-black tracking-label uppercase">Minősített kivitelező</p>
                    <p className="truncate text-xs text-slate-200">Fővárosi Vízművek Zrt. &amp; FCSM Zrt.</p>
                  </div>
                </div>
              </div>
            </div>
          </div>
        </div>

        <dl className="mt-12 grid grid-cols-1 gap-4 sm:mt-16 sm:grid-cols-2 lg:grid-cols-4">
          {trustMetrics.map((metric) => (
            <div
              key={metric.label}
              className="rounded-3xl border border-line bg-white/90 px-5 py-5 shadow-sm transition-colors duration-200 hover:border-brand/30"
            >
              <dt className="label-caps">{metric.label}</dt>
              <dd className="mt-2 text-2xl font-black tracking-tight text-brand sm:text-3xl">{metric.value}</dd>
              <dd className="mt-1 text-xs leading-relaxed text-ink-muted">{metric.detail}</dd>
            </div>
          ))}
        </dl>

        <ul className="mx-auto mt-8 grid max-w-6xl grid-cols-1 gap-4 sm:mt-10 sm:gap-6 md:grid-cols-2">
          {advantages.map((text, index) => (
            <FeatureCard key={text} as="li" icon={CircleCheckBig} accent={accentAt(index)} title={text} />
          ))}
        </ul>
      </Container>
    </section>
  );
}
