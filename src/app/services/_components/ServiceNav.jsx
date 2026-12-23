import Link from "next/link";
import { ArrowLeftIcon, ArrowRightIcon } from "@heroicons/react/24/outline";
import { services } from "@/shared/data/services";

// Previous and next service, so visitors can keep browsing.
export default function ServiceNav({ slug }) {
  const i = services.findIndex((s) => s.slug === slug);
  const prev = services[(i - 1 + services.length) % services.length];
  const next = services[(i + 1) % services.length];

  const base =
    "group flex flex-col gap-3 bg-night p-8 transition-colors duration-300 hover:bg-paper hover:text-ink sm:p-12";

  return (
    <nav aria-label="More services" className="bg-night text-white">
      <div className="wrap">
        <div className="grid gap-px bg-white/10 md:grid-cols-2">
          <Link href={`/services/${prev.slug}`} className={base}>
            <span className="flex items-center gap-2 text-sm text-mute transition-colors group-hover:text-mute-ink">
              <ArrowLeftIcon className="h-4 w-4" aria-hidden="true" />
              Previous service
            </span>
            <span className="text-2xl font-medium sm:text-4xl">{prev.title}</span>
          </Link>
          <Link href={`/services/${next.slug}`} className={`${base} md:items-end md:text-right`}>
            <span className="flex items-center gap-2 text-sm text-mute transition-colors group-hover:text-mute-ink">
              Next service
              <ArrowRightIcon className="h-4 w-4" aria-hidden="true" />
            </span>
            <span className="text-2xl font-medium sm:text-4xl">{next.title}</span>
          </Link>
        </div>
      </div>
    </nav>
  );
}
