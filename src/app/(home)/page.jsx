import Hero from "./_components/Hero";
import Intro from "./_components/Intro";
import ServicesSection from "./_components/ServicesSection";
import BlogPreview from "./_components/BlogPreview";
import WhyBetter from "@/shared/sections/WhyBetter";
import Testimonials from "@/shared/sections/Testimonials";

export default function HomePage() {
  return (
    <>
      <Hero />
      <Intro />
      <WhyBetter />
      <ServicesSection />
      <Testimonials />
      <BlogPreview />
    </>
  );
}
