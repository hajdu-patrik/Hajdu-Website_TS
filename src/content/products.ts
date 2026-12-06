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
    kicker: "Kizárólagos hazai forgalmazás",
    brand: "Clayton Mark (USA)",
    description:
      "Amerikai Clayton Mark gyártmányú, egész évben használható kerti csap öntöttvas csaptesttel, sárgaréz kifolyóval és rozsdaálló csapszárral a téli fagyok ellen.",
    image: "/termekek/FagymentesKertiCsapTermekNoBg.webp",
    alt: "Clayton Mark fagymentes kerti csap termékfotó kültéri vízvételi ponthoz",
    emailSubject: "Érdeklődés: Fagymentes kerti csap (Clayton Mark)",
    features: [
      "Fagyhatár alatti szelep, téli víztelenítés nélkül is használható",
      "Erős öntöttvas csaptest, sárgaréz kifolyó és rozsdaálló szár",
      "Kertes házakhoz, gazdaságokhoz és üzemi udvarokhoz is ideális",
    ],
    specs: [
      { label: "Gyártó", value: "Clayton Mark (USA)" },
      { label: "Forgalmazás", value: "Kizárólagos hazai forgalmazó" },
      { label: "Fagyvédelem", value: "Fagyhatár alatti leeresztőszelep" },
      { label: "Anyagminőség", value: "Öntöttvas test, sárgaréz kifolyó" },
      { label: "Beépítés", value: "Többféle mélység, tanácsadással" },
    ],
  },
  {
    id: "kezi-szivattyu",
    title: "Manuális kézi szivattyú",
    kicker: "Áramfüggetlen vízvételi megoldás",
    description:
      "Masszív öntöttvas testtel és rozsdaálló csapszárral készülő kézi szivattyú olyan kertekbe, nyaralókba és telephelyekre, ahol elektromos áram nélkül kell biztos vízvétel.",
    image: "/termekek/FagymentesKertiKutTermekNoBg.webp",
    alt: "Manuális kézi szivattyú termékfotó kültéri vízvételhez",
    emailSubject: "Érdeklődés: Manuális kézi szivattyú",
    features: [
      "Teljesen áramfüggetlen működés, bárhol megbízhatóan üzemel",
      "Erős öntöttvas ház és korrózióálló belső alkatrészek",
      "Kertekhez, nyaralókhoz és üzemi vízvételi pontokhoz is kiváló",
    ],
    specs: [
      { label: "Működés", value: "100% manuális, áram nélkül" },
      { label: "Kialakítás", value: "Öntöttvas test, rozsdaálló szár" },
      { label: "Karbantartás", value: "Egyszerű, tartós mechanika" },
      { label: "Felhasználás", value: "Kert, nyaraló, üzemi vízvétel" },
      { label: "Tanácsadás", value: "Közvetlen ügyvezetői egyeztetés" },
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
      "A kar elzárásakor az állványcsőben maradó víz a föld alatti leeresztőnyíláson át automatikusan távozik a kavicságyba, így a felszíni csőszakasz teljesen üres marad.",
  },
  {
    step: "03",
    title: "Azonnali vízvétel télen is",
    description:
      "Fagyos időben is elég felhajtani a kart: nincs szükség őszi téliesítésre, víztelenítő aknára vagy külön elzárásra, a csap egész évben azonnal használható.",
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
