import type { Metadata } from "next";
import { notFound } from "next/navigation";
import { pageMeta } from "@/lib/meta";
import { SERVICES, servicePath } from "@/services";
import { ServicePage } from "@/components/services/ServicePages";

export const dynamicParams = false;
export const generateStaticParams = () => SERVICES.map((s) => ({ slug: s.en.slug }));

const find = async (params: Promise<{ slug: string }>) => {
  const { slug } = await params;
  return SERVICES.find((s) => s.en.slug === slug) ?? notFound();
};

export async function generateMetadata({ params }: PageProps<"/services/[slug]">): Promise<Metadata> {
  const s = await find(params);
  return pageMeta(s.en.title, s.en.description, servicePath(s, "en"), { locale: "en", alternates: { en: servicePath(s, "en"), fr: servicePath(s, "fr") } });
}

export default async function Page({ params }: PageProps<"/services/[slug]">) {
  return <ServicePage service={await find(params)} locale="en" />;
}
