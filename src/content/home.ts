import { company, yearsOfExperience } from "@/content/site";

export type CompanyLink = Readonly<{ name: string; url: string }>;

export type TrustMetric = Readonly<{
  value: string;
  label: string;
  detail: string;
}>;

export const trustMetrics: readonly TrustMetric[] = [
  {
    value: `${yearsOfExperience}+ év`,
    label: `${company.foundingYear} óta a piacon`,
    detail: "Folyamatos közmű- és mélyépítési tapasztalat",
  },
  {
    value: "Minősített",
    label: "Fővárosi Vízművek & FCSM",
    detail: "Regisztrált, minősített kivitelező partner",
  },
  {
    value: "10+ év",
    label: "Liszt Ferenc Repülőtér",
    detail: "Folyamatos vízhálózati hibajavítás",
  },
  {
    value: "Kizárólagos",
    label: "Clayton Mark forgalmazás",
    detail: "Amerikai fagymentes kerti csapok itthon",
  },
];

export const advantages: readonly string[] = [
  `Több mint ${yearsOfExperience} év tapasztalat közműépítésben, vízellátásban és csatornázásban.`,
  "Budapest és környéke ivóvíz-, szennyvíz- és csapadékvíz-projektjeihez igazodó kivitelezés.",
  "Fagymentes kerti csap és vízvételi megoldások közvetlen szakmai háttérrel.",
  "Gyors ajánlatadás, átlátható kommunikáció és gyakorlati tereptapasztalat.",
];

export const suppliers: readonly CompanyLink[] = [
  { name: "Szebeton Zrt.", url: "https://szebeton.hu" },
  { name: "DT Közmű Kft.", url: "https://dtkozmu.hu" },
  { name: "Terra Metal Kft.", url: "https://terrametal.hu" },
  { name: "SW Umwelttechnik Kft.", url: "https://www.sw-umwelttechnik.hu" },
  { name: "Wilo Kft.", url: "https://wilo.com/hu/hu/" },
  { name: "Sikla Kft.", url: "https://www.sikla.hu" },
  { name: "BG-Graspointner Kft.", url: "https://www.bg-graspointner.com/hu-hu" },
];

export const mainClients: readonly CompanyLink[] = [
  { name: "KÉSZ Zrt.", url: "https://www.keszgroup.com" },
  { name: "COLAS Zrt.", url: "https://colas.hu" },
  { name: "A-Híd Zrt.", url: "https://www.ahid.hu" },
  { name: "Belfry Kft.", url: "https://belfrygroup.eu/hu/" },
  { name: "Laky Zrt.", url: "https://www.laki.hu" },
  { name: "DVM Group", url: "https://dvmgroup.com" },
  { name: "AVICO Műszaki Iroda", url: "https://avicogroup.hu" },
  { name: "Főkert Zrt.", url: "https://fokert.budapestikozmuvek.hu" },
  { name: "Várkapitányság", url: "https://varkapitanysag.hu" },
  { name: "FCSM Zrt.", url: "https://www.fcsm.hu" },
  { name: "Airport Facility Management Kft.", url: "https://future-fm.hu" },
  { name: "Kiving Kft.", url: "https://www.kiving.hu" },
  { name: "Market Zrt.", url: "https://www.market.hu" },
  { name: "West Hungária Bau Kft.", url: "https://whb.hu" },
];
