export type ProductSpec = Readonly<{
  label: string;
  value: string;
}>;

export type Product = Readonly<{
  id: string;
  title: string;
  kicker: string;
  brand?: string;
  description: string;
  image: string;
  alt: string;
  emailSubject: string;
  features: readonly string[];
  specs: readonly ProductSpec[];
}>;

export const products: readonly Product[] = [
  {
    id: "fagymentes-kerti-csap",
    title: "Fagymentes kerti csap",
    kicker: "Kiemelt termék · Kizárólagos hazai forgalmazás",
    brand: "Clayton Mark (USA)",
    description:
      "Amerikai Clayton Mark gyártmányú, egész évben használható fagymentes kerti csap. Erőteljes öntöttvas csaptest, sárgaréz vízkifolyó és rozsdaálló csapszár biztosítja a megbízható kültéri vízvételt a leghidegebb téli napokon is.",
    image: "/termekek/FagymentesKertiCsapTermekNoBg.webp",
    alt: "Clayton Mark fagymentes kerti csap termékfotó kültéri vízvételi ponthoz",
    emailSubject: "Érdeklődés: Fagymentes kerti csap (Clayton Mark)",
    features: [
      "Fagyhatár alatti szeleprendszer – nem szükséges télen elzárni vagy vízteleníteni",
      "Erős öntöttvas csaptest, sárgaréz kifolyó és rozsdaálló alkatrészek",
      "Kertes házakhoz, gazdaságokhoz, parkokhoz és üzemi területekhez is ideális",
    ],
    specs: [
      { label: "Gyártó", value: "Clayton Mark (USA)" },
      { label: "Hazai forgalmazás", value: "Kizárólagos forgalmazó – Hajdú Közmű Kft." },
      { label: "Fagyvédelem elve", value: "Fagyhatár alatti elzáró- és leeresztőszelep" },
      { label: "Anyagminőség", value: "Öntöttvas fej, sárgaréz kifolyó, korrózióálló szár" },
      { label: "Telepítés és méretezés", value: "Igény szerint választható beépítési mélység, szakmai tanácsadással" },
    ],
  },
  {
    id: "kezi-szivattyu",
    title: "Manuális kézi szivattyú",
    kicker: "Vízvételi megoldás áram nélkül",
    description:
      "Erős öntöttvas testtel és rozsdaálló csapszárral rendelkező kézi szivattyú. Jó választás olyan helyekre, ahol nincs elektromos áram, de fontos a biztos, megbízható vízvétel.",
    image: "/termekek/FagymentesKertiKutTermekNoBg.webp",
    alt: "Manuális kézi szivattyú termékfotó kültéri vízvételhez",
    emailSubject: "Érdeklődés: Manuális kézi szivattyú",
    features: [
      "Stabil, hosszú élettartamú öntöttvas kivitel",
      "Teljesen áramfüggetlen működés, egyszerű karbantartás",
      "Kerti, udvari, nyaralói vagy ipari segéd-vízvételi pontokhoz",
    ],
    specs: [
      { label: "Működés", value: "100% manuális, elektromos áram nélkül" },
      { label: "Konstrukció", value: "Masszív öntöttvas test, rozsdaálló csapszár" },
      { label: "Karbantartás", value: "Egyszerű szerkezet, hosszú élettartam" },
      { label: "Felhasználás", value: "Kert, udvar, mezőgazdasági és üzemi vízvétel" },
    ],
  },
];

export type HowItWorksStep = Readonly<{
  step: string;
  title: string;
  description: string;
}>;

export const frostFreeSteps: readonly HowItWorksStep[] = [
  {
    step: "01",
    title: "Elzárás a fagyhatár alatt",
    description:
      "A fagymentes kerti csap tényleges elzárószelepe mélyen a talajszint, a hazai fagyhatár alatt helyezkedik el, így a hálózati víz soha nem fagy meg benne.",
  },
  {
    step: "02",
    title: "Automatikus vízleeresztés",
    description:
      "A kar elzárásakor az állványcsőben maradó víz a föld alatti leeresztőnyíláson át automatikusan távozik a kavicságyba – a felszíni csőszakasz teljesen üres marad.",
  },
  {
    step: "03",
    title: "Azonnali vízvétel télen is",
    description:
      "Fagyos időben is elég felhajtani a kart: nincs szükség őszi téliesítésre, víztelenítő aknára vagy külön elzárásra – egész évben azonnal használható.",
  },
];

export type ProductFaq = Readonly<{
  question: string;
  answer: string;
}>;

export const productFaqs: readonly ProductFaq[] = [
  {
    question: "Tényleg nem kell téliesíteni a Clayton Mark fagymentes kerti csapot?",
    answer:
      "Igen, szakszerű beépítés (fagyhatár alatti telepítés és megfelelő kavicságy a vízelvezetéshez) esetén minden elzárás után magától leürül a felszíni csőszakasz, ezért egész télen használható marad.",
  },
  {
    question: "Vállalják a beépítést vagy műszaki tanácsadást is?",
    answer:
      "Közműépítő szakcégként a termék kiválasztásában és a megfelelő beépítési mélység meghatározásában is segítünk, Budapesten és környékén pedig a szakszerű telepítésről is tudunk egyeztetni.",
  },
  {
    question: "Miért nincs feltüntetve fix ár az oldalon?",
    answer:
      "A pontos ár a választott beépítési mélységtől, darabszámtól és az esetleges kiegészítőktől vagy kivitelezési igénytől függ. Az ajánlatkérő űrlapon vagy telefonon gyors, személyre szabott ajánlatot adunk.",
  },
  {
    question: "Hogyan tudom átvenni vagy megrendelni a terméket?",
    answer:
      "Ajánlatkérés és egyeztetés után személyes átvétel lehetséges óbudai telephelyünkön (1033 Budapest, Csikós u. 13-15.), illetve egyedi egyeztetés szerint egyéb átvételi megoldás is szóba jöhet.",
  },
];
