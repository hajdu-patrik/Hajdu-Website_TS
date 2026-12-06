import { MarqueeTrack } from "@/components/home/MarqueeTrack";
import { Container } from "@/components/ui/Container";
import type { CompanyLink } from "@/content/home";

type CompanyShowcaseProps = Readonly<{
  id: string;
  title: string;
  companies: readonly CompanyLink[];
  /** Seconds for one pass of `companies`. */
  duration: number;
}>;

export function CompanyShowcase({ id, title, companies, duration }: CompanyShowcaseProps) {
  return (
    <section aria-labelledby={id} className="overflow-hidden border-y border-line bg-white py-12 sm:py-16">
      <Container className="mb-6 sm:mb-8">
        <h2 id={id} className="eyebrow text-center sm:text-sm">
          {title}
        </h2>
      </Container>

      <MarqueeTrack companies={companies} duration={duration} />
    </section>
  );
}
