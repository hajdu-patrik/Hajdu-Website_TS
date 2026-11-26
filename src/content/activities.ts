import {
  CloudRain,
  Construction,
  Droplets,
  Factory,
  Flame,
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

/** Areas of work listed on the "Rólunk" page, in display order. */
export const activities: readonly Activity[] = [
  { text: "Ivóvíz- és tűzi vezetékek tervezése, kivitelezése, fenntartása.", icon: Droplets },
  { text: "Tűzi vízvezetékek tervezése, kivitelezése, fenntartása.", icon: Flame },
  {
    text: "Szennyvízcsatorna hálózatok tervezése (gravitációs, nyomott), kivitelezése, fenntartása.",
    icon: Waves,
  },
  { text: "Vizes árkok, vízmosások, patakmedrek rendezése, átépítése, fenntartása.", icon: Mountain },
  { text: "Gabion és Reno rendszerek kiépítése (gátak, támfalak).", icon: Shield },
  { text: "Nyomásfokozó gépházak rekonstrukciója, építése.", icon: Gauge },
  { text: "Víztározó medencék rekonstrukciója, építése.", icon: Warehouse },
  { text: "Víztornyok rekonstrukciója, építése.", icon: TowerControl },
  { text: "Szennyvízátemelő gépházak rekonstrukciója, építése.", icon: Factory },
  { text: "Szennyvíztelepek rekonstrukciója, építése.", icon: Construction },
  {
    text: "Víz- és szennyvízátemelők, valamint hálózatok karbantartása, javítása, üzemeltetése.",
    icon: Wrench,
  },
  { text: "Aszfalt- és térburkolatú utak építése.", icon: Route },
  { text: "Hidakon végzett csővezeték-rekonstrukciós munkák.", icon: Workflow },
  { text: "Hidak, felüljárók felújítása, építése.", icon: Construction },
  { text: "Tűzvédelmi szerelvények felülvizsgálata, dokumentálása.", icon: ShieldCheck },
  { text: "Lakás- és locsolási célú mellékvízmérő szerelések.", icon: House },
  { text: "Regisztrált szerelőként víz- és csatornabekötés kivitelezése.", icon: PlugZap },
  {
    text: "Csapadékcsatorna hálózatok tervezése (nyílt és zárt rendszerű kialakításban), kivitelezése, fenntartása.",
    icon: CloudRain,
  },
  {
    text: "Stratégiailag fontos létesítmények területén végzett munkák (erőművek, nemzetközi repülőtér, gyógyszeripar, információs hivatal).",
    icon: Plane,
  },
];
