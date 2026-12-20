// Структурированные данные (schema.org) для Google, Bing и ИИ-поиска. Только факты, которые видны на сайте и в CV.
import { content } from "@/content";
import { SERVICES, servicePath, UI, type Faq, type Service } from "@/services";
import { PRICE } from "@/pricing";
import type { Locale } from "@/i18n/config";
import { SITE_NAME, SITE_URL } from "./meta";

const abs = (path: string) => (path === "/" ? `${SITE_URL}/` : SITE_URL + path);
const PERSON = `${SITE_URL}/#person`;
const BUSINESS = `${SITE_URL}/#business`;
const LUX = { "@type": "Country", name: "Luxembourg" };

/** Средняя цена для поисковиков: евро без НДС, точная сумма — в смете. */
const priceSpec = (id: string) => {
  const { price, unit } = PRICE[id];
  return { "@type": unit ? "UnitPriceSpecification" : "PriceSpecification", priceCurrency: "EUR", price, valueAddedTaxIncluded: false, description: "Average price in Luxembourg. The exact price is in the quote.", ...(unit && { unitCode: unit }) };
};

export function homeGraph(l: Locale) {
  return {
    "@context": "https://schema.org",
    "@graph": [
      { "@type": "WebSite", "@id": `${SITE_URL}/#website`, url: `${SITE_URL}/`, name: SITE_NAME, inLanguage: ["en", "fr"], publisher: { "@id": PERSON } },
      {
        "@type": "Person",
        "@id": PERSON,
        name: SITE_NAME,
        alternateName: "Ekaterina Kass",
        url: `${SITE_URL}/`,
        image: abs(content.about.photo),
        jobTitle: ["Product Designer", "UX/UI Designer", "Web Designer"],
        description: l === "fr" ? "Product designer et designer UX/UI senior au Luxembourg, plus de 10 ans d’expérience." : "Senior product and UX/UI designer in Luxembourg with 10+ years of experience.",
        address: { "@type": "PostalAddress", addressCountry: "LU" },
        worksFor: { "@type": "Organization", name: "Cyberr", url: "https://cyberr.ai/" },
        knowsLanguage: ["en", "ru"],
        knowsAbout: [...new Set([...content.about.services.map((s) => s.label), ...content.process.skills])],
        sameAs: content.footer.socials.map((s) => s.href),
      },
      {
        "@type": "ProfessionalService",
        "@id": BUSINESS,
        name: `${SITE_NAME}, design services`,
        url: abs(UI[l].servicesPath),
        image: abs("/og-v2.jpg"),
        founder: { "@id": PERSON },
        address: { "@type": "PostalAddress", addressCountry: "LU" },
        areaServed: LUX,
        hasOfferCatalog: {
          "@type": "OfferCatalog",
          name: UI[l].services,
          itemListElement: SERVICES.map((s) => ({ "@type": "Offer", priceSpecification: priceSpec(s.id), itemOffered: { "@type": "Service", name: s[l].name, url: abs(servicePath(s, l)) } })),
        },
      },
    ],
  };
}

const faqPage = (faq: Faq[]) => ({
  "@type": "FAQPage",
  mainEntity: faq.map((f) => ({ "@type": "Question", name: f.q, acceptedAnswer: { "@type": "Answer", text: f.a } })),
});

const crumbs = (list: [string, string][]) => ({
  "@type": "BreadcrumbList",
  itemListElement: list.map(([name, path], i) => ({ "@type": "ListItem", position: i + 1, name, item: abs(path) })),
});

const person = { "@type": "Person", "@id": PERSON, name: SITE_NAME, url: `${SITE_URL}/` };

export function serviceGraph(s: Service, l: Locale) {
  const t = s[l];
  const ui = UI[l];
  return {
    "@context": "https://schema.org",
    "@graph": [
      { "@type": "Service", name: t.h1, serviceType: t.name, description: t.description, url: abs(servicePath(s, l)), areaServed: LUX, provider: person, offers: { "@type": "Offer", priceSpecification: priceSpec(s.id) } },
      crumbs([[ui.home, ui.homePath], [ui.services, ui.servicesPath], [t.name, servicePath(s, l)]]),
      faqPage(t.faq),
    ],
  };
}

export function listGraph(l: Locale) {
  const ui = UI[l];
  return {
    "@context": "https://schema.org",
    "@graph": [
      { "@type": "ItemList", name: ui.index.h1, itemListElement: SERVICES.map((s, i) => ({ "@type": "ListItem", position: i + 1, name: s[l].name, url: abs(servicePath(s, l)) })) },
      crumbs([[ui.home, ui.homePath], [ui.services, ui.servicesPath]]),
    ],
  };
}

export function pricingGraph(l: Locale, faq: Faq[]) {
  const ui = UI[l];
  return { "@context": "https://schema.org", "@graph": [crumbs([[ui.home, ui.homePath], [ui.pricing, ui.pricingPath]]), faqPage(faq)] };
}
