import type { Metadata } from "next";

// Основной адрес сайта. Задан явно: от него зависят canonical, sitemap и превью.
export const SITE_URL = "https://ekaterinakass.pro";

export const SITE_NAME = "Ekaterina Kasakina";

const OG_IMAGE = {
  url: "/og-v2.jpg",
  width: 1200,
  height: 630,
  alt: "Ekaterina Kasakina — Product Designer based in Luxembourg",
};

type Options = { locale?: "en" | "fr"; alternates?: { en: string; fr: string } };

/** Метаданные страницы + canonical + превью для мессенджеров/соцсетей.
 *  path — адрес страницы без домена; alternates — адреса английской и французской версий, если есть обе.
 *  Картинка превью одна на весь сайт: public/og-v2.jpg (1200×630; первый вариант — public/og.jpg). */
export function pageMeta(title: string, description: string, path: string, { locale = "en", alternates }: Options = {}): Metadata {
  return {
    title,
    description,
    alternates: {
      canonical: path,
      ...(alternates && { languages: { en: alternates.en, fr: alternates.fr, "x-default": alternates.en } }),
    },
    openGraph: { type: "website", siteName: SITE_NAME, locale: locale === "fr" ? "fr_FR" : "en_US", url: path, title, description, images: [OG_IMAGE] },
    twitter: { card: "summary_large_image", title, description, images: [OG_IMAGE] },
  };
}
