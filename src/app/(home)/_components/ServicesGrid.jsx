import Link from "next/link";
import { ArrowUpRightIcon } from "@heroicons/react/24/outline";
import ServiceIcon from "@/shared/ui/ServiceIcon";
import { services } from "@/shared/data/services";

export default function ServicesGrid({ list = services }) {
  return (
    <ul className="grid gap-px bg-white/10 sm:grid-cols-2 lg:grid-cols-3">
      {list.map((s) => (
        <li key={s.slug} data-reveal className="bg-night">
          <Link
            href={`/services/${s.slug}`}
            className="group flex h-full min-h-[22rem] flex-col p-7 transition-colors duration-300 hover:bg-[#1d1d1d] sm:p-9"
          >
            <div className="flex items-start justify-between gap-4">
              <h3 className="text-xl font-medium leading-snug sm:text-2xl">{s.title}</h3>
              <ArrowUpRightIcon
                className="h-6 w-6 shrink-0 text-white opacity-0 transition duration-300 group-hover:translate-x-1 group-hover:-translate-y-1 group-hover:opacity-100"
                aria-hidden="true"
              />
            </div>
            <ServiceIcon
              name={s.icon}
              className="mt-10 h-11 w-11 text-[#a8a8a8] transition-colors duration-300 group-hover:text-white"
            />
            <p className="mt-6 text-sm leading-relaxed text-mute">{s.summary}</p>
          </Link>
        </li>
      ))}
    </ul>
  );
}
