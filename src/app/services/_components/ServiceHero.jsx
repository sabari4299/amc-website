import Link from "next/link";
import ServiceIcon from "@/shared/ui/ServiceIcon";
import { delay } from "@/shared/lib/motion";

export default function ServiceHero({ service }) {
  return (
    <header className="bg-night pb-16 pt-36 text-white sm:pb-20 sm:pt-44">
      <div className="wrap grid gap-10 lg:grid-cols-[1.6fr_1fr] lg:items-end">
        <div>
          <nav aria-label="Breadcrumb" className="fade-up text-sm text-mute">
            <Link href="/services" className="hover:text-white">
              Services
            </Link>{" "}
            <span aria-hidden="true">/</span> <span className="text-white">{service.title}</span>
          </nav>
          <h1
            style={delay(1, 120)}
            className="fade-up mt-6 text-5xl font-medium leading-[0.95] tracking-tight sm:text-7xl lg:text-8xl"
          >
            {service.title}
          </h1>
          <p
            style={delay(2, 120)}
            className="fade-up mt-8 max-w-2xl text-lg leading-relaxed text-mute sm:text-xl"
          >
            {service.summary}
          </p>
        </div>
        <div className="hidden justify-self-end lg:block" aria-hidden="true">
          <span className="flex h-56 w-56 items-center justify-center rounded-full border border-white/15">
            <ServiceIcon name={service.icon} className="h-24 w-24" />
          </span>
        </div>
      </div>
    </header>
  );
}
