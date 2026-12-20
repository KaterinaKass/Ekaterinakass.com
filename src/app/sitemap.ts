import type { MetadataRoute } from "next";
import { content } from "@/content";
import { SITE_URL } from "@/lib/meta";
import { SERVICES, servicePath, UI } from "@/services";

const abs = (p: string) => (p === "/" ? `${SITE_URL}/` : SITE_URL + p);

/** Все страницы сайта. Новые кейсы попадают сюда сами из content.work.items. */
export default function sitemap(): MetadataRoute.Sitemap {
  const pairs: [string, string][] = [
    ["/", "/fr"],
    [UI.en.servicesPath, UI.fr.servicesPath],
    [UI.en.pricingPath, UI.fr.pricingPath],
    ...SERVICES.map((s): [string, string] => [servicePath(s, "en"), servicePath(s, "fr")]),
  ];
  const single = ["/work", "/about", ...content.work.items.map((w) => w.href), "/work/cyberr-technical-tests/research-scripts"];
  return [
    ...pairs.flatMap(([en, fr]) => [en, fr].map((p) => ({ url: abs(p), alternates: { languages: { en: abs(en), fr: abs(fr) } } }))),
    ...single.map((p) => ({ url: abs(p) })),
  ];
}
