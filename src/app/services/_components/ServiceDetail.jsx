import Link from "next/link";
import Media from "@/shared/ui/Media";
import { findImage, findVideo } from "@/shared/lib/assets";

// Media for each service (both optional): public/images/services/<slug>.jpg and/or public/videos/services/<slug>.mp4
export default function ServiceDetail({ service }) {
  const hasMedia = Boolean(
    findImage(`services/${service.slug}`) || findVideo(`services/${service.slug}`),
  );

  return (
    <section className="bg-night text-white">
      <div className="wrap pb-16 sm:pb-24">
        {hasMedia && (
          <div
            data-reveal
            className="relative mb-16 aspect-[16/8] overflow-hidden rounded-3xl bg-[#1d1d1d]"
          >
            <Media
              name={`services/${service.slug}`}
              alt={service.title}
              sizes="(min-width: 1280px) 1200px, 100vw"
              priority
            />
          </div>
        )}

        <div className="grid gap-12 lg:grid-cols-[1fr_1.6fr]">
          <div data-reveal className="lg:sticky lg:top-28 lg:self-start">
            <h2 className="text-4xl font-medium tracking-tight sm:text-6xl">What we do</h2>
            <p className="mt-4 max-w-xs text-mute">
              {service.items.length} ways we can help with {service.title.toLowerCase()}.
            </p>
            <Link href="/contact" className="btn btn-light mt-8">
              Start a project
            </Link>
          </div>

          <ol className="divide-y divide-white/10 border-y border-white/10">
            {service.items.map((item, i) => (
              <li
                key={item}
                data-reveal
                className="group flex items-baseline gap-6 py-6 text-2xl text-white/80 transition-colors hover:text-white sm:py-7 sm:text-3xl"
              >
                <span className="w-8 shrink-0 text-sm text-mute">
                  {String(i + 1).padStart(2, "0")}
                </span>
                <span className="transition-transform duration-300 group-hover:translate-x-2">
                  {item}
                </span>
              </li>
            ))}
          </ol>
        </div>
      </div>
    </section>
  );
}
