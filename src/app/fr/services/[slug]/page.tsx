import type { Metadata } from "next";
import { notFound } from "next/navigation";
import { pageMeta } from "@/lib/meta";
import { SERVICES, servicePath } from "@/services";
import { ServicePage } from "@/components/services/ServicePages";

export const dynamicParams = false;
export const generateStaticParams = () => SERVICES.map((s) => ({ slug: s.fr.slug }));

const find = async (params: Promise<{ slug: string }>) => {
  const { slug } = await params;
  return SERVICES.find((s) => s.fr.slug === slug) ?? notFound();
};

export async function generateMetadata({ params }: PageProps<"/fr/services/[slug]">): Promise<Metadata> {
  const s = await find(params);
  return pageMeta(s.fr.title, s.fr.description, servicePath(s, "fr"), { locale: "fr", alternates: { en: servicePath(s, "en"), fr: servicePath(s, "fr") } });
}

export default async function Page({ params }: PageProps<"/fr/services/[slug]">) {
  return <ServicePage service={await find(params)} locale="fr" />;
}
