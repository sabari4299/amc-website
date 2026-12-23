import { ChevronDoubleDownIcon } from "@heroicons/react/24/outline";
import AmcLogo from "@/shared/ui/AmcLogo";
import ClientsStrip from "./ClientsStrip";
import ShowreelCard from "./ShowreelCard";
import { site } from "@/shared/data/site";
import { delay } from "@/shared/lib/motion";

export default function Hero() {
  const video = "/videos/home/intro_video.mp4";

  return (
    <>
      <section
        id="top"
        className="relative flex h-[92svh] min-h-[40rem] flex-col overflow-hidden bg-sand text-ink"
      >
        {/* Vertical guide lines */}
        <div aria-hidden="true" className="pointer-events-none absolute inset-0">
          {[7.5, 32.5, 57.5, 82.5].map((left) => (
            <span
              key={left}
              className="absolute inset-y-0 w-px bg-white/80"
              style={{ left: `${left}%` }}
            />
          ))}
        </div>

        {/* Background text */}
        <p
          aria-hidden="true"
          className="pointer-events-none absolute -right-[4vw] top-[44%] select-none text-[27vw] font-bold leading-none tracking-tight text-white/75"
        >
          #amc
        </p>

        {/* Hero content */}
        <div className="relative mt-[15svh] flex flex-col items-center px-4 text-center">
          <h1 className="sr-only">
            Arion Media Corp: strategy and design that bring brands to life
          </h1>

          <AmcLogo className="fade-up h-36 w-auto text-logo sm:h-56" />

          <p
            style={delay(1, 150)}
            className="fade-up mt-5 max-w-xl text-base text-mute-ink sm:text-xl"
          >
            {site.tagline}
          </p>
        </div>

        {/* Bottom section */}
        <div className="relative mt-auto flex items-end justify-between px-4 pb-10 sm:px-8">
          <div style={delay(2, 150)} className="fade-up">
            {/* Space reserved for minimized video */}
            <div className="h-44 w-72 sm:h-56 sm:w-96" />
          </div>

          <a
            href="#intro"
            aria-label="Scroll to content"
            className="flex flex-col items-center gap-1 text-ink"
          >
            <span className="flex h-9 w-5 items-start justify-center rounded-full bg-ink pt-2">
              <span className="h-1.5 w-1.5 rounded-full bg-sand" />
            </span>

            <ChevronDoubleDownIcon className="bounce-y h-5 w-5" aria-hidden="true" />
          </a>
        </div>
      </section>

      <ClientsStrip />

      {/* Full-screen intro video */}
      <ShowreelCard introvideo={video} />
    </>
  );
}
