import Marquee from "@/shared/ui/Marquee";
import ClientMark from "@/shared/ui/ClientMark";
import { clients } from "@/shared/data/clients";

export default function ClientsStrip() {
  return (
    <section aria-label="Our clients" className="bg-sand py-8 text-ink">
      <Marquee gap="4.5rem" speed={36}>
        {clients.map((c) => (
          <ClientMark key={c.slug} client={c} />
        ))}
      </Marquee>
    </section>
  );
}
