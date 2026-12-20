import { contentFr } from "@/content.fr";
import { pageMeta } from "@/lib/meta";
import { HomePage } from "@/components/HomePage";

export const metadata = pageMeta(contentFr.meta.title, contentFr.meta.description, "/fr", { locale: "fr", alternates: { en: "/", fr: "/fr" } });

export default function Page() {
  return <HomePage fr />;
}
