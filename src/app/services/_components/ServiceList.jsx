import Link from "next/link";
import { ArrowUpRightIcon } from "@heroicons/react/24/outline";
import { services } from "@/shared/data/services";

// A big index: one row per service. The row turns light on hover.
export default function ServiceList() {
  return (
    <section className="bg-night pb-8 text-white">
      <ul className="wrap divide-y divide-white/10 border-b border-white/10 py-6 sm:py-10">
        {services.map((s, i) => (
          <li key={s.slug} data-reveal>
            <Link
              href={`/services/${s.slug}`}
              className="group -mx-4 grid items-center gap-3 rounded-2xl px-4 py-8 transition-colors duration-300 hover:bg-paper hover:text-ink sm:-mx-6 sm:px-6 md:grid-cols-[4rem_1.3fr_1.5fr_3rem] md:gap-8 md:py-10"
            >
              <span className="text-sm text-mute transition-colors group-hover:text-mute-ink">
                {String(i + 1).padStart(2, "0")}
              </span>
              <h2 className="text-3xl font-medium leading-tight tracking-tight sm:text-5xl">
                {s.title}
              </h2>
              <p className="text-sm leading-relaxed text-mute transition-colors group-hover:text-mute-ink sm:text-base">
                {s.summary}
              </p>
              <ArrowUpRightIcon
                className="hidden h-9 w-9 justify-self-end transition-transform duration-300 group-hover:rotate-12 md:block"
                aria-hidden="true"
              />
            </Link>
          </li>
        ))}
      </ul>
    </section>
  );
}
