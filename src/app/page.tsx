import { content } from "@/content";
import { pageMeta } from "@/lib/meta";
import { HomePage } from "@/components/HomePage";

export const metadata = pageMeta(content.meta.title, content.meta.description, "/", { alternates: { en: "/", fr: "/fr" } });

export default function Page() {
  return <HomePage />;
}
