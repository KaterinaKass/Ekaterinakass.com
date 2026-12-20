// Краткая справка о сайте для ИИ-помощников (формат llmstxt.org). Собирается из тех же текстов, что и страницы.
import { content } from "@/content";
import { SITE_URL } from "@/lib/meta";
import { PRICE_TEXT } from "@/pricing";
import { SERVICES, servicePath, UI } from "@/services";

export const dynamic = "force-static";

export function GET() {
  const link = (name: string, path: string, note: string) => `- [${name}](${SITE_URL}${path}): ${note}`;
  const text = [
    "# Ekaterina Kasakina",
    "",
    `> ${content.meta.description}`,
    "",
    "Based in Luxembourg. Working languages: English and Russian. Every project is quoted individually, after a short brief.",
    "",
    "## Services",
    ...SERVICES.map((s) => link(s.en.name, servicePath(s, "en"), s.en.description)),
    "",
    "## Prices",
    link("How much does design cost in Luxembourg", UI.en.pricingPath, "Average prices in Luxembourg, what changes them, and the state aid for SMEs."),
    "",
    "Average prices in Luxembourg, excluding VAT (December 2026):",
    ...SERVICES.map((s) => `- ${s.en.name}: ${PRICE_TEXT.en[s.id]}`),
    "",
    "## Work",
    ...content.work.items.map((w) => link(w.name, w.href, w.resultNote)),
    "",
    "## About",
    link("About", "/about", content.about.meta.description),
    `- [LinkedIn](${content.contact.linkedin})`,
    "",
    "## Français",
    ...SERVICES.map((s) => link(s.fr.name, servicePath(s, "fr"), s.fr.description)),
    link("Tarifs", UI.fr.pricingPath, "Prix moyens au Luxembourg d’un site, d’une application ou d’un logo."),
    "",
  ].join("\n");
  return new Response(text, { headers: { "Content-Type": "text/plain; charset=utf-8" } });
}
