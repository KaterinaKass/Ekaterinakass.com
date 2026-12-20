import type { MetadataRoute } from "next";
import { SITE_URL } from "@/lib/meta";

// Открыто всем, включая ботов ИИ-поиска (GPTBot, OAI-SearchBot, ClaudeBot, PerplexityBot, Google-Extended): отдельных правил им не нужно.
export default function robots(): MetadataRoute.Robots {
  return { rules: { userAgent: "*", allow: "/", disallow: "/api/" }, sitemap: `${SITE_URL}/sitemap.xml` };
}
