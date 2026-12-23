import Testimonials from "@/shared/sections/Testimonials";
import Cta from "@/shared/sections/Cta";
import PortfolioHero from "./_components/PortfolioHero";
import ProjectGrid from "./_components/ProjectGrid";
import ClientWall from "./_components/ClientWall";

export const metadata = {
  title: "Portfolio",
  description:
    "Brands that trust Arion Media Corp, across healthcare, technology, hospitality, travel, finance and education.",
};

export default function PortfolioPage() {
  return (
    <>
      <PortfolioHero />
      <ProjectGrid />
      <ClientWall />
      <Testimonials />
      <Cta />
    </>
  );
}
