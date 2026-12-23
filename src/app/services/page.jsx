import Cta from "@/shared/sections/Cta";
import ServicesIntro from "./_components/ServicesIntro";
import ServiceList from "./_components/ServiceList";

export const metadata = {
  title: "Services",
  description:
    "Branding, campaign planning, digital advertising, print, social media, content, SEO, video production and creative design from Arion Media Corp.",
};

export default function ServicesPage() {
  return (
    <>
      <ServicesIntro />
      <ServiceList />
      <Cta />
    </>
  );
}
