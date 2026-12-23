import Media from "@/shared/ui/Media";
import { projects } from "../_data";

// Project cards. Add projects in ../_data.js and a cover in public/images/portfolio/<slug>.jpg
export default function ProjectGrid() {
  if (projects.length === 0) return null;

  return (
    <section className="bg-paper pb-20 text-ink">
      <ul className="wrap grid gap-x-8 gap-y-14 sm:grid-cols-2 lg:grid-cols-3">
        {projects.map((p) => (
          <li key={p.slug} data-reveal className="group">
            <div className="relative aspect-[4/3] overflow-hidden rounded-3xl bg-fog">
              <Media
                name={`portfolio/${p.slug}`}
                alt={p.title}
                sizes="(min-width: 1024px) 33vw, (min-width: 640px) 50vw, 100vw"
              />
              <div className="absolute inset-0 flex items-end bg-linear-to-t from-black/70 via-transparent to-transparent p-6 text-white opacity-0 transition-opacity duration-300 group-hover:opacity-100">
                <span className="text-sm">{p.service}</span>
              </div>
            </div>
            <h3 className="mt-5 text-2xl font-medium">{p.title}</h3>
            <p className="mt-1 text-mute-ink">{p.client}</p>
          </li>
        ))}
      </ul>
    </section>
  );
}
