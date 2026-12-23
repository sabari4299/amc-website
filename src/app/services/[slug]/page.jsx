import { notFound } from "next/navigation";
import Cta from "@/shared/sections/Cta";
import { services } from "@/shared/data/services";
import ServiceHero from "../_components/ServiceHero";
import ServiceDetail from "../_components/ServiceDetail";
import ServiceNav from "../_components/ServiceNav";

export function generateStaticParams() {
  return services.map((s) => ({ slug: s.slug }));
}

export async function generateMetadata({ params }) {
  const { slug } = await params;
  const service = services.find((s) => s.slug === slug);
  if (!service) return {};
  return { title: service.title, description: service.summary };
}

export default async function ServicePage({ params }) {
  const { slug } = await params;
  const service = services.find((s) => s.slug === slug);
  if (!service) notFound();

  return (
    <>
      <ServiceHero service={service} />
      <ServiceDetail service={service} />
      <ServiceNav slug={slug} />
      <Cta />
    </>
  );
}
