import { company } from "@/content/site";

type PageContent = Readonly<{
  path: string;
  /** Short page name; the " | Hajdú Közmű Kft." suffix is added to the <title> and the JSON-LD name. */
  title: string;
  /** Meta description: kept to about 160 characters so search results do not truncate it. */
  description: string;
  /**
   * ISO date of the page's last significant content or markup change: the sitemap `lastmod` and the
   * JSON-LD `dateModified`. Bump it only for the page that changed, so the dates stay trustworthy.
   */
  updatedAt: string;
}>;

/** The home page title is absolute (it already carries the company name), so it has no suffix. */
export const homeTitle = `${company.name} | Fagymentes kerti csap és közműépítés`;

/** SEO copy of every public route. Metadata, JSON-LD, the sitemap and llms.txt all read from here. */
export const pages = {
  home: {
    path: "/",
    updatedAt: "2026-12-06",
    title: homeTitle,
    description: `A Hajdú Közmű Kft. ${company.foundingYear} óta végez közműépítést, ivóvíz- és csatornahálózat-kivitelezést Budapesten és környékén, és fagymentes kerti csapokat forgalmaz.`,
  },
  about: {
    path: "/rolunk",
    updatedAt: "2026-12-06",
    title: "Rólunk és referenciáink",
    description:
      "A Hajdú Közmű Kft. (Hajdu Közmű) története, közműépítési és csatornázási referenciái, ivóvízellátási és mélyépítési tapasztalata Budapesten.",
  },
  products: {
    path: "/termekek",
    updatedAt: "2026-12-06",
    title: "Fagymentes kerti csap és kézi szivattyú",
    description:
      "Amerikai Clayton Mark fagymentes kerti csap kizárólagos hazai forgalmazótól és masszív kézi szivattyú egész éves kültéri vízvételhez. Kérjen gyors ajánlatot!",
  },
  grants: {
    path: "/palyazatok",
    updatedAt: "2026-11-26",
    title: "Pályázatok és technológiai megújulás",
    description:
      "A Hajdú Közmű Kft. technológiai megújulása pályázati támogatással: a fejlesztés a közműépítési, csatornázási és vízellátási munkák hatékonyságát növelte.",
  },
  faq: {
    path: "/gyakori-kerdesek",
    updatedAt: "2026-11-26",
    title: "Gyakori kérdések",
    description:
      "A Hajdú Közmű Kft. gyakori kérdései: céginformációk, tapasztalat, közműépítési munkatípusok és ajánlatkéréshez kapcsolódó válaszok egy helyen.",
  },
  contact: {
    path: "/kapcsolat",
    updatedAt: "2026-12-06",
    title: "Kapcsolat és ajánlatkérés",
    description:
      "Lépjen kapcsolatba a Hajdú Közmű Kft. csapatával: online ajánlatkérő űrlap, ügyvezetői elérhetőségek, élő nyitvatartás és telephely térkép Budapesten.",
  },
  imprint: {
    path: "/impresszum",
    updatedAt: "2026-12-06",
    title: "Impresszum",
    description:
      "A Hajdú Közmű Kft. hivatalos cégadatai, cégjegyzékszáma, adószáma, székhelye és a weboldal tárhelyszolgáltatójának adatai.",
  },
  privacy: {
    path: "/adatkezeles",
    updatedAt: "2026-12-06",
    title: "Adatkezelési tájékoztató",
    description:
      "A hajdu.hu adatkezelési tájékoztatója: kapcsolatfelvételi és ajánlatkérési adatok kezelése, Google Térkép betöltés és GDPR szerinti jogok.",
  },
} as const satisfies Record<string, PageContent>;
