import Stats from "@/shared/sections/Stats";
import WhyBetter from "@/shared/sections/WhyBetter";
import Cta from "@/shared/sections/Cta";
import AboutHero from "./_components/AboutHero";
import Manifesto from "./_components/Manifesto";
import Approach from "./_components/Approach";

export const metadata = {
  title: "About us",
  description:
    "Arion Media Corp is a dedicated team of thinkers, creators, and problem-solvers committed to producing outstanding results.",
};

export default function AboutPage() {
  return (
    <>
      <AboutHero />
      <Manifesto />
      <section className="bg-night pb-24 text-white">
        <Approach />
        <Stats />
      </section>
      <WhyBetter />
      <Cta />
    </>
  );
}
