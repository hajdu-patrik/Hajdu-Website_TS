import { ArrowRight, Mail, CircleCheckBig } from "lucide-react";
import { Button } from "@/components/ui/Button";
import { FeatureCard } from "@/components/ui/Card";
import { Container } from "@/components/ui/Container";
import { accentAt } from "@/components/ui/accents";
import { company } from "@/content/site";

type HomeHeroProps = Readonly<{
  advantages: readonly string[];
}>;

export function HomeHero({ advantages }: HomeHeroProps) {
  return (
    <section aria-labelledby="home-hero-title" className="relative overflow-hidden py-14 sm:py-20">
      <div
        aria-hidden="true"
        className="pointer-events-none absolute top-1/2 left-1/2 h-90 w-170 -translate-1/2 rounded-full bg-brand-cyan/10 blur-glow sm:h-125 sm:w-200"
      />

      <Container className="relative">
        <div className="mx-auto mb-10 max-w-4xl text-center sm:mb-12">
          <h1 id="home-hero-title" className="mb-3 text-[2rem] leading-none font-black tracking-tighter sm:mb-5 sm:text-5xl lg:text-7xl">
            {company.name}
          </h1>
          <p className="eyebrow mb-6 sm:mb-8 sm:text-sm">Garantált elégedettség</p>
          <p className="mx-auto max-w-3xl text-base leading-relaxed font-light text-ink-muted sm:text-lg">
            <span className="block">Minden projektet a megérdemelt tisztelettel kezelünk.</span>
            <span className="block font-semibold text-brand">Közműépítés mesterfokon.</span>
          </p>

          <div className="mt-8 flex flex-col items-center justify-center gap-3 sm:mt-10 sm:flex-row sm:gap-4">
            <Button size="lg" href="/termekek" className="w-full gap-3 sm:w-auto">
              Fagymentes kerti csap
              <ArrowRight size={18} />
            </Button>
            <Button variant="secondary" size="lg" href="/kapcsolat#ajanlatkeres" className="w-full gap-3 sm:w-auto">
              Ajánlatkérés
              <Mail size={18} />
            </Button>
          </div>
        </div>

        <ul className="mx-auto grid max-w-5xl grid-cols-1 gap-4 sm:gap-6 md:grid-cols-2">
          {advantages.map((text, index) => (
            <FeatureCard key={text} as="li" icon={CircleCheckBig} accent={accentAt(index)} title={text} />
          ))}
        </ul>
      </Container>
    </section>
  );
}
