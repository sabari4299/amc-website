import { SparklesIcon } from "@heroicons/react/24/outline";
import Marquee from "@/shared/ui/Marquee";
import { services } from "@/shared/data/services";
import { delay } from "@/shared/lib/motion";

export default function ServicesIntro() {
  return (
    <header className="overflow-hidden bg-night pt-36 text-white sm:pt-44">
      <div className="wrap">
        <p className="fade-up text-sm font-medium uppercase tracking-widest text-mute">
          Our services
        </p>
        <h1
          style={delay(1, 120)}
          className="outline-text fade-up mt-4 text-[17vw] font-bold leading-[0.85] tracking-tight sm:text-[14vw]"
        >
          Services
        </h1>
        <p
          style={delay(2, 120)}
          className="fade-up mt-8 max-w-2xl text-lg leading-relaxed text-mute sm:text-xl"
        >
          360-degree advertising services. We offer digital marketing, branding, social media
          management, and public relations services, among other things.
        </p>
      </div>
      <Marquee gap="2rem" speed={55} className="mt-14 border-y border-white/10 py-4">
        {services.map((s) => (
          <span
            key={s.slug}
            className="flex items-center gap-8 whitespace-nowrap text-xs font-medium uppercase tracking-wide"
          >
            <SparklesIcon className="h-4 w-4" aria-hidden="true" />
            {s.title}
          </span>
        ))}
      </Marquee>
    </header>
  );
}
