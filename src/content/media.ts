export type Photo = Readonly<{
  src: string;
  alt: string;
  title?: string;
  category?: string;
}>;

/** "Legutóbbi projektek" on the home page. */
export const projectPhotos: readonly Photo[] = [
  {
    src: "/projektek/LegutobbiProjektek1.webp",
    alt: "Csatornázási kivitelezés földmunkával és nehézgépekkel",
    title: "Szennyvízcsatorna kivitelezés",
    category: "Csatornázás",
  },
  {
    src: "/projektek/LegutobbiProjektek2.webp",
    alt: "Közműépítési referencia munkaterület Budapest környékén",
    title: "Közműhálózat építés és kiváltás",
    category: "Közműépítés",
  },
  {
    src: "/projektek/LegutobbiProjektek3.webp",
    alt: "Ivóvízellátási hálózat kivitelezése terepi környezetben",
    title: "Ivóvíz-gerincvezeték szerelés",
    category: "Vízellátás",
  },
  {
    src: "/projektek/LegutobbiProjektek4.webp",
    alt: "Mélyépítési és közműépítési munkafolyamat a helyszínen",
    title: "Mélyépítési munkafázis",
    category: "Mélyépítés",
  },
  {
    src: "/projektek/LegutobbiProjektek5.webp",
    alt: "Szennyvízcsatornázási kivitelezés gépparkkal",
    title: "Gépesített árokásás és csőfektetés",
    category: "Csatornázás",
  },
  {
    src: "/projektek/LegutobbiProjektek6.webp",
    alt: "Készülő közműhálózati referencia projekt",
    title: "Hálózati rekonstrukció és helyreállítás",
    category: "Rekonstrukció",
  },
];

/** Reference photo gallery of the "Rólunk" page. */
export const aboutPhotos: readonly Photo[] = [
  {
    src: "/rolunk/FotovalogatasMunkainkrol1.webp",
    alt: "Közműépítési helyszín előkészítése és földmunka",
    title: "Munkaterület előkészítés és földmunka",
    category: "Földmunka",
  },
  {
    src: "/rolunk/FotovalogatasMunkainkrol2.webp",
    alt: "Csatornázási kivitelezési munkafázis közelről",
    title: "Csatornahálózat szerelés",
    category: "Csatornázás",
  },
  {
    src: "/rolunk/FotovalogatasMunkainkrol3.webp",
    alt: "Ivóvízellátási rendszerhez kapcsolódó szerelési munka",
    title: "Ivóvíz- és szerelvénybeépítés",
    category: "Vízellátás",
  },
  {
    src: "/rolunk/FotovalogatasMunkainkrol4.webp",
    alt: "Munkagép és kivitelezői csapat terepi környezetben",
    title: "Saját munkagéppark terepen",
    category: "Kivitelezés",
  },
  {
    src: "/rolunk/FotovalogatasMunkainkrol5.webp",
    alt: "Helyreállítási és mélyépítési feladat a projekt végén",
    title: "Burkolat- és terephelyreállítás",
    category: "Helyreállítás",
  },
  {
    src: "/rolunk/FotovalogatasMunkainkrol6.webp",
    alt: "Referencia munkaterület a Hajdú Közmű Kft. kivitelezésében",
    title: "Komplex közműépítési referencia",
    category: "Referencia",
  },
];

/** Information board of the funded project on the "Pályázatok" page. */
export const grantPhoto: Photo = {
  src: "/palyazatok/Palyazat.webp",
  alt: "Széchenyi 2020 tájékoztató tábla: Hajdú Közmű Kft. technológiai megújulása, 9,6 millió forint vissza nem térítendő támogatás",
};
