export type Photo = Readonly<{ src: string; alt: string }>;

/** "Legutóbbi projektek" on the home page. */
export const projectPhotos: readonly Photo[] = [
  { src: "/projektek/LegutobbiProjektek1.webp", alt: "Csatornázási kivitelezés földmunkával és nehézgépekkel" },
  { src: "/projektek/LegutobbiProjektek2.webp", alt: "Közműépítési referencia munkaterület Budapest környékén" },
  { src: "/projektek/LegutobbiProjektek3.webp", alt: "Ivóvízellátási hálózat kivitelezése terepi környezetben" },
  { src: "/projektek/LegutobbiProjektek4.webp", alt: "Mélyépítési és közműépítési munkafolyamat a helyszínen" },
  { src: "/projektek/LegutobbiProjektek5.webp", alt: "Szennyvízcsatornázási kivitelezés gépparkkal" },
  { src: "/projektek/LegutobbiProjektek6.webp", alt: "Készülő közműhálózati referencia projekt" },
];

/** Reference photo gallery of the "Rólunk" page. */
export const aboutPhotos: readonly Photo[] = [
  "Közműépítési helyszín előkészítése és földmunka",
  "Csatornázási kivitelezési munkafázis közelről",
  "Ivóvízellátási rendszerhez kapcsolódó szerelési munka",
  "Munkagép és kivitelezői csapat terepi környezetben",
  "Helyreállítási és mélyépítési feladat a projekt végén",
  "Referencia munkaterület a Hajdú Közmű Kft. kivitelezésében",
].map((alt, index) => ({ src: `/rolunk/FotovalogatasMunkainkrol${index + 1}.webp`, alt }));

/** Information board of the funded project on the "Pályázatok" page. */
export const grantPhoto: Photo = {
  src: "/palyazatok/Palyazat.webp",
  alt: "Széchenyi 2020 tájékoztató tábla: Hajdú Közmű Kft. technológiai megújulása, 9,6 millió forint vissza nem térítendő támogatás",
};
