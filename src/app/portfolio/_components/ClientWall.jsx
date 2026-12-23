import ClientMark from "@/shared/ui/ClientMark";
import { clients } from "@/shared/data/clients";

// Logos start in grey and show their colours on hover.
export default function ClientWall() {
  return (
    <section className="bg-sand pb-20 pt-16 text-ink sm:pb-28 sm:pt-24">
      <div className="wrap">
        <h2 data-reveal className="text-3xl font-medium tracking-tight sm:text-5xl">
          Our clients
        </h2>
        <ul className="mt-10 grid grid-cols-2 gap-3 sm:grid-cols-3 sm:gap-4 lg:grid-cols-4">
          {clients.map((c) => (
            <li
              key={c.slug}
              data-reveal
              className="flex aspect-[3/2] items-center justify-center rounded-2xl bg-white p-6 grayscale transition duration-300 hover:-translate-y-1 hover:grayscale-0"
            >
              <ClientMark client={c} size="lg" />
            </li>
          ))}
        </ul>
        <p data-reveal className="mt-8 text-mute-ink">
          Detailed case studies are coming soon.
        </p>
      </div>
    </section>
  );
}
