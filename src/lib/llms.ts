import { activities } from "@/content/activities";
import { faqItems } from "@/content/faq";
import { grant } from "@/content/grant";
import { mainClients, suppliers } from "@/content/home";
import { pages } from "@/content/pages";
import { frostFreeSteps, productFaqs, products } from "@/content/products";
import { company, managers, openingHours, siteUrl } from "@/content/site";
import { absoluteUrl, companyDescription, services, siteName } from "@/lib/seo";

/**
 * Plain-text, Markdown-formatted site summaries for AI answer engines (https://llmstxt.org). They are
 * built from the same content modules as the pages, so they cannot drift from what the site says.
 */

const englishSummary =
  "Hungarian utility-construction company based in Budapest: drinking-water supply, sewer and storm-water networks and civil engineering, plus frost-free garden taps and hand pumps. The site content is in Hungarian.";

/** The newest page date; ISO dates sort as strings. */
const lastUpdatedAt = Object.values(pages)
  .map((page) => page.updatedAt)
  .sort()
  .at(-1);

const link = (label: string, path: string, note?: string) =>
  `- [${label}](${absoluteUrl(path)})${note ? `: ${note}` : ""}`;

const hoursLines = openingHours.map((entry) => `- ${entry.label}: ${entry.hours}`);

const contactLines = [
  `- Teljes cégnév: ${company.legalName}`,
  `- Cégjegyzékszám: ${company.registrationNumber}, Adószám: ${company.taxNumber}`,
  `- Cím: ${company.address.full}`,
  `- Telefon: ${company.phone.display}`,
  `- E-mail: ${company.email}`,
  ...managers.map((manager) => `- ${manager.name} (ügyvezető): ${manager.email}, ${manager.phone.display}`),
];

function header(): string[] {
  return [
    `# ${siteName}`,
    "",
    `> ${companyDescription}`,
    "",
    englishSummary,
    "",
    `Alapítva: ${company.foundingYear}. Webhely: ${siteUrl}. Nyelv: magyar (hu-HU). Utolsó tartalmi frissítés: ${lastUpdatedAt}.`,
  ];
}

const pageLinks = [
  link("Főoldal", pages.home.path, pages.home.description),
  link(pages.about.title, pages.about.path, pages.about.description),
  link(pages.products.title, pages.products.path, pages.products.description),
  link(pages.grants.title, pages.grants.path, pages.grants.description),
  link(pages.faq.title, pages.faq.path, pages.faq.description),
  link(pages.contact.title, pages.contact.path, pages.contact.description),
  link(pages.imprint.title, pages.imprint.path, pages.imprint.description),
  link(pages.privacy.title, pages.privacy.path, pages.privacy.description),
];

/** /llms.txt: the short index with links to the detailed pages. */
export function buildLlmsTxt(): string {
  return [
    ...header(),
    "",
    "## Oldalak",
    "",
    ...pageLinks,
    "",
    "## Elérhetőség",
    "",
    ...contactLines,
    "",
    "Nyitvatartás:",
    "",
    ...hoursLines,
    "",
    "## Optional",
    "",
    link("Teljes tartalom egy fájlban (llms-full.txt)", "/llms-full.txt", "az összes oldal tartalma Markdownban"),
    `- [Facebook](${company.facebookUrl})`,
    link("Webhelytérkép", "/sitemap.xml"),
    "",
  ].join("\n");
}

/** /llms-full.txt: the content of every page in one Markdown document. */
export function buildLlmsFullTxt(): string {
  return [
    ...header(),
    "",
    "## Szolgáltatások",
    "",
    `Működési terület: Budapest és környéke (Pest vármegye); egyedi egyeztetéssel más helyszínek is. Fő szakterületek: ${services.join(", ")}.`,
    "",
    ...activities.map((activity) => `- ${activity.text}`),
    "",
    `## Termékek (${absoluteUrl(pages.products.path)})`,
    "",
    `Árat az oldal nem közöl. Ajánlat az online űrlapon (${absoluteUrl(`${pages.contact.path}#ajanlatkeres`)}), telefonon vagy e-mailben kérhető.`,
    "",
    ...products.flatMap((product) => [
      `### ${product.title}`,
      "",
      product.description,
      "",
      ...product.features.map((feature) => `- ${feature}`),
      "",
      "Műszaki és forgalmazási adatok:",
      "",
      ...product.specs.map((spec) => `- ${spec.label}: ${spec.value}`),
      "",
      `Részletek: ${absoluteUrl(`${pages.products.path}#${product.id}`)}`,
      "",
    ]),
    "### Hogyan marad fagymentes a csap télen is?",
    "",
    ...frostFreeSteps.map((item) => `${Number(item.step)}. ${item.title}: ${item.description}`),
    "",
    "### Gyakori kérdések a termékekről",
    "",
    ...productFaqs.flatMap((item) => [`#### ${item.question}`, "", item.answer, ""]),
    `## Pályázat (${absoluteUrl(pages.grants.path)})`,
    "",
    `- Projekt: ${grant.title}`,
    `- Kedvezményezett: ${grant.beneficiary}`,
    `- Támogatás összege: ${grant.amountDisplay}`,
    `- Támogatás mértéke: ${grant.rateDisplay}`,
    `- Azonosító: ${grant.identifier}`,
    `- Befejezés: ${grant.completedDisplay}`,
    "",
    ...grant.content.flatMap((paragraph) => [paragraph, ""]),
    ...grant.highlights.map((item) => `- ${item}`),
    "",
    `## Gyakori kérdések (${absoluteUrl(pages.faq.path)})`,
    "",
    ...faqItems.flatMap((item) => [`### ${item.question}`, "", item.answer, ""]),
    "## Főbb megrendelők",
    "",
    ...mainClients.map((client) => `- [${client.name}](${client.url})`),
    "",
    "## Főbb beszállítók",
    "",
    ...suppliers.map((supplier) => `- [${supplier.name}](${supplier.url})`),
    "",
    `## Elérhetőség (${absoluteUrl(pages.contact.path)})`,
    "",
    ...contactLines,
    "",
    "Nyitvatartás:",
    "",
    ...hoursLines,
    "",
    "## Oldalak",
    "",
    ...pageLinks,
    "",
  ].join("\n");
}

/** Shared response for the two text routes. */
export function textResponse(body: string): Response {
  return new Response(body, {
    headers: {
      "Content-Type": "text/plain; charset=utf-8",
      // The files are for AI agents; keep them out of the regular search index.
      "X-Robots-Tag": "noindex",
    },
  });
}
