export type Product = Readonly<{
  id: string;
  title: string;
  kicker: string;
  description: string;
  image: string;
  alt: string;
  emailSubject: string;
  features: readonly string[];
}>;

export const products: readonly Product[] = [
  {
    id: "fagymentes-kerti-csap",
    title: "Fagymentes kerti csap",
    kicker: "Kiemelt termék",
    description:
      "Erőteljes öntöttvas csaptest, sárgaréz vízkifolyóval és rozsdaálló csapszárral. Megbízható kültéri vízvételi megoldás, amely ellenáll a téli fagyoknak is.",
    image: "/termekek/FagymentesKertiCsapTermekNoBg.webp",
    alt: "Fagymentes kerti csap termékfotó kültéri vízvételi ponthoz",
    emailSubject: "Érdeklődés: Fagymentes kerti csap",
    features: [
      "Télálló, kültéri használatra tervezett konstrukció",
      "Erős öntöttvas csaptest és rozsdaálló alkatrészek",
      "Kertes házakhoz, udvarokhoz és üzemi környezethez is alkalmas",
    ],
  },
  {
    id: "kezi-szivattyu",
    title: "Manuális kézi szivattyú",
    kicker: "Vízvételi megoldás áram nélkül",
    description:
      "Erős öntöttvas testtel és rozsdaálló csapszárral rendelkező kézi szivattyú. Jó választás olyan helyekre, ahol nincs elektromos áram, de fontos a biztos vízvétel.",
    image: "/termekek/FagymentesKertiKutTermekNoBg.webp",
    alt: "Manuális kézi szivattyú termékfotó kültéri vízvételhez",
    emailSubject: "Érdeklődés: Manuális kézi szivattyú",
    features: [
      "Stabil, hosszú élettartamú öntöttvas kivitel",
      "Áramfüggetlen használat, egyszerű karbantartás",
      "Kerti, udvari vagy ipari segéd-vízvételi pontokhoz is használható",
    ],
  },
];
