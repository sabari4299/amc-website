import { SparklesIcon } from "@heroicons/react/24/outline";
import Marquee from "@/shared/ui/Marquee";
import ServicesGrid from "./ServicesGrid";
import { keywords } from "../_data";

export default function ServicesSection() {
  return (
    <section className="bg-night text-white">
      <Marquee gap="2rem" speed={50} className="border-y border-white/10 py-4">
        {keywords.map((k) => (
          <span
            key={k}
            className="flex items-center gap-8 whitespace-nowrap text-xs font-medium uppercase tracking-wide"
          >
            <SparklesIcon className="h-4 w-4" aria-hidden="true" />
            {k}
          </span>
        ))}
      </Marquee>

      <div className="wrap py-16 sm:py-24">
        <h2 data-reveal className="text-3xl font-medium tracking-tight sm:text-5xl">
          Our Services
        </h2>
        <div className="mt-12">
          <ServicesGrid />
        </div>
      </div>
    </section>
  );
}
