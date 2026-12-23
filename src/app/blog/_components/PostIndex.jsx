import Link from "next/link";
import { ArrowUpRightIcon } from "@heroicons/react/24/outline";
import BlogCover from "@/shared/sections/BlogCover";
import { formatDate } from "@/shared/lib/motion";

// All other articles as an index, grouped by year.
export default function PostIndex({ posts }) {
  const byYear = {};
  for (const p of posts) {
    const year = p.date.slice(0, 4);
    (byYear[year] ||= []).push(p);
  }
  const years = Object.keys(byYear).sort((a, b) => b - a);

  return (
    <section className="bg-paper pb-24 text-ink">
      <div className="wrap">
        <h2 data-reveal className="text-sm font-medium uppercase tracking-widest text-mute-ink">
          All articles
        </h2>
        {years.map((year) => (
          <div key={year} className="mt-8 grid gap-4 md:grid-cols-[8rem_1fr]">
            <p data-reveal className="text-4xl font-medium tracking-tight text-mute-ink">
              {year}
            </p>
            <ul className="divide-y divide-ink/10 border-y border-ink/10">
              {byYear[year].map((p) => (
                <li key={p.slug} data-reveal>
                  <Link
                    href={`/blog/${p.slug}`}
                    className="group -mx-3 grid items-center gap-4 rounded-2xl px-3 py-5 transition-colors duration-300 hover:bg-fog sm:grid-cols-[7rem_1fr_2rem] sm:gap-6"
                  >
                    <BlogCover post={p} className="hidden w-28 sm:block" />
                    <span>
                      <span className="block text-xl font-medium leading-snug sm:text-2xl">
                        {p.title}
                      </span>
                      <span className="mt-1 block text-sm text-mute-ink">{formatDate(p.date)}</span>
                    </span>
                    <ArrowUpRightIcon
                      className="hidden h-6 w-6 transition-transform duration-300 group-hover:rotate-12 sm:block"
                      aria-hidden="true"
                    />
                  </Link>
                </li>
              ))}
            </ul>
          </div>
        ))}
      </div>
    </section>
  );
}
