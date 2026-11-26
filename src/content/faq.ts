import { yearsOfExperience } from "@/content/site";

type FaqItem = Readonly<{ question: string; answer: string }>;

export const faqItems: readonly FaqItem[] = [
  {
    question: "Milyen szerepkörökben dolgoztunk az elmúlt években?",
    answer: `Több mint ${yearsOfExperience} éves gyakorlattal rendelkezünk fővállalkozói, generálvállalkozói és alvállalkozói kivitelezések területén, komplex közműrendszer-feladatokkal.`,
  },
  {
    question: "Milyen kiemelt referenciáink vannak?",
    answer:
      "Minősített vállalkozóként dolgozunk a Fővárosi Vízművek Zrt. és az FCSM Zrt. számára, és több mint 10 éve végzünk vízhálózati hibajavításokat a Budapest Liszt Ferenc repülőtéren.",
  },
  {
    question: "Milyen típusú infrastruktúra-projektekben veszünk részt?",
    answer:
      "Ivóvíz- és szennyvízhálózatok építése mellett közlekedési és vasúti beruházásokhoz kapcsolódó közműkiváltási, vízelvezetési és rekonstrukciós feladatokat is végzünk.",
  },
  {
    question: "Milyen műszaki háttérrel dolgozunk?",
    answer:
      "Tapasztalt munkairányítói csapatunk mellett megfelelő darabszámú és kiváló minőségű gépjármű- és munkagéppark támogatja a folyamatos kivitelezést.",
  },
  {
    question: "Milyen különleges termékforgalmazói jogosultsággal rendelkezünk?",
    answer:
      "Kizárólagos forgalmazói vagyunk az amerikai Clayton Mark cég egész évben használható, fagymentes kerti csap termékeinek.",
  },
  {
    question: "Milyen területen vállalunk kivitelezést?",
    answer:
      "Elsősorban Budapest és környéke a fő működési terület, de a konkrét projekt műszaki tartalmától függően egyedi egyeztetés alapján más helyszínek is szóba jöhetnek.",
  },
];
