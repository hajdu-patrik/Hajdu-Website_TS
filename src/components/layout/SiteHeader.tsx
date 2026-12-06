import { Mail } from "lucide-react";
import { Button } from "@/components/ui/Button";
import { Container } from "@/components/ui/Container";
import { DesktopNav } from "@/components/layout/DesktopNav";
import { Logo } from "@/components/layout/Logo";
import { MobileMenu } from "@/components/layout/MobileMenu";

export function SiteHeader() {
  return (
    <header className="sticky top-0 z-40 border-b border-line/80 bg-white/90 backdrop-blur-xl">
      <Container className="flex h-16 items-center justify-between gap-6 sm:h-18">
        <Logo />
        <div className="hidden items-center gap-4 lg:flex xl:gap-6">
          <DesktopNav />
          <Button size="sm" href="/kapcsolat#ajanlatkeres">
            <Mail size={15} aria-hidden="true" />
            Ajánlatkérés
          </Button>
        </div>
        <MobileMenu logo={<Logo />} />
      </Container>
    </header>
  );
}
