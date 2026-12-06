import {
  CloudRain,
  Construction,
  Droplets,
  Factory,
  Gauge,
  House,
  Mountain,
  Plane,
  PlugZap,
  Route,
  Shield,
  ShieldCheck,
  TowerControl,
  Warehouse,
  Waves,
  Workflow,
  Wrench,
  type LucideIcon,
} from "lucide-react";

export type Activity = Readonly<{ text: string; icon: LucideIcon }>;

export type ActivityGroup = Readonly<{
  id: string;
  eyebrow: string;
  title: string;
  items: readonly Activity[];
}>;

/** Thematic areas of work shown on the "Rólunk" page. */
export const activityGroups: readonly ActivityGroup[] = [
  {
    id: "vizellatas",
    eyebrow: "Ivóvíz és tűzvédelem",
    title: "Ivóvíz- és tűzivíz-hálózatok",
    items: [
      { text: "Ivóvíz- és tűzivíz-vezetékek tervezése, kivitelezése, fenntartása.", icon: Droplets },
      { text: "Nyomásfokozó gépházak rekonstrukciója, építése.", icon: Gauge },
      { text: "Víztározó medencék és víztornyok rekonstrukciója, építése.", icon: Warehouse },
      { text: "Víztornyok gépészeti és csőhálózati felújítása.", icon: TowerControl },
      { text: "Tűzvédelmi szerelvények felülvizsgálata, dokumentálása.", icon: ShieldCheck },
      { text: "Lakás- és locsolási célú mellékvízmérő szerelések.", icon: House },
    ],
  },
  {
    id: "csatornazas",
    eyebrow: "Szennyvíz és csapadékvíz",
    title: "Csatornázás és vízelvezetés",
    items: [
      {
        text: "Szennyvízcsatorna hálózatok tervezése (gravitációs, nyomott), kivitelezése, fenntartása.",
        icon: Waves,
      },
      {
        text: "Csapadékcsatorna hálózatok tervezése (nyílt és zárt rendszerű kialakításban), kivitelezése, fenntartása.",
        icon: CloudRain,
      },
      { text: "Szennyvízátemelő gépházak rekonstrukciója, építése.", icon: Factory },
      { text: "Szennyvíztelepek rekonstrukciója, építése.", icon: Construction },
      { text: "Vizes árkok, vízmosások, patakmedrek rendezése, átépítése, fenntartása.", icon: Mountain },
      { text: "Regisztrált szerelőként víz- és csatornabekötés kivitelezése.", icon: PlugZap },
    ],
  },
  {
    id: "mutargyak-melyepites",
    eyebrow: "Mélyépítés és szerkezetek",
    title: "Műtárgyak, hidak és burkolatok",
    items: [
      { text: "Gabion és Reno rendszerek kiépítése (gátak, támfalak).", icon: Shield },
      { text: "Hidakon végzett csővezeték-rekonstrukciós munkák.", icon: Workflow },
      { text: "Hidak, felüljárók felújítása, építése.", icon: Construction },
      { text: "Aszfalt- és térburkolatú utak építése és helyreállítása.", icon: Route },
    ],
  },
  {
    id: "uzemeltetes-specialis",
    eyebrow: "Karbantartás és kiemelt helyszínek",
    title: "Üzemeltetés és speciális létesítmények",
    items: [
      {
        text: "Víz- és szennyvízátemelők, valamint hálózatok karbantartása, javítása, üzemeltetése.",
        icon: Wrench,
      },
      {
        text: "Stratégiailag fontos létesítmények területén végzett munkák (erőművek, nemzetközi repülőtér, gyógyszeripar, információs hivatal).",
        icon: Plane,
      },
    ],
  },
];

/** Flat list kept in sync with `activityGroups` for llms.txt and search summaries. */
export const activities: readonly Activity[] = activityGroups.flatMap((group) => group.items);
