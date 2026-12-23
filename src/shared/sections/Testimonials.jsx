import TestimonialSlider from "@/shared/sections/TestimonialSlider";
import ClientMark from "@/shared/ui/ClientMark";
import { clients } from "@/shared/data/clients";
import { testimonials } from "@/shared/data/testimonials";
import { findImage } from "@/shared/lib/assets";

// Used on the home and portfolio pages.
export default function Testimonials() {
  const items = testimonials.map((t) => ({ ...t, avatar: findImage(`testimonials/${t.slug}`) }));

  return (
    <section className="bg-night px-3 pb-16 text-white sm:px-6">
      <div
        data-reveal
        className="mx-auto max-w-7xl overflow-hidden rounded-[2rem] border border-white/10 bg-[linear-gradient(135deg,#050505_0%,#14161a_55%,#272b2f_100%)] p-6 sm:p-12"
      >
        <TestimonialSlider items={items} />

        <p className="mt-14 text-center text-base font-medium sm:text-lg">
          Trusted by businesses big and small, everywhere.
        </p>
        <ul className="mt-6 flex flex-wrap items-center justify-center gap-x-10 gap-y-4 text-white/90">
          {clients.map((c) => (
            <li key={c.slug}>
              <ClientMark client={c} tone="dark" size="sm" />
            </li>
          ))}
        </ul>
      </div>
    </section>
  );
}
