import { ArrowDownIcon } from "@heroicons/react/24/outline";
import { delay } from "@/shared/lib/motion";

// Light, oversized headline. This page is built to feel like a magazine opening.
export default function AboutHero() {
  return (
    <header className="bg-paper pb-14 pt-36 text-logo sm:pb-20 sm:pt-44">
      <div className="wrap">
        <p className="fade-up text-sm font-medium uppercase tracking-widest text-mute-ink">
          About us
        </p>
        <h1
          style={delay(1, 120)}
          className="fade-up mt-6 text-[14.5vw] font-bold leading-[0.88] tracking-tight sm:text-[11vw] lg:text-[9.5rem]"
        >
          We’re more than an agency.
        </h1>
        <div className="mt-12 flex flex-wrap items-end justify-between gap-8">
          <p
            style={delay(2, 120)}
            className="fade-up max-w-xl text-lg leading-relaxed text-mute-ink sm:text-xl"
          >
            A dedicated team of thinkers, creators, and problem-solvers committed to producing
            outstanding results.
          </p>
          <a
            href="#story"
            aria-label="Read our story"
            className="flex h-14 w-14 items-center justify-center rounded-full border border-logo/30 transition hover:bg-logo hover:text-paper"
          >
            <ArrowDownIcon className="h-6 w-6" aria-hidden="true" />
          </a>
        </div>
      </div>
    </header>
  );
}
