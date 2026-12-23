import Link from "next/link";
import AmcLogo from "@/shared/ui/AmcLogo";
import SocialIcon from "@/shared/ui/SocialIcon";
import { contact, navLinks, socials } from "@/shared/data/site";
import { services } from "@/shared/data/services";

export default function Footer() {
  return (
    <footer className="bg-sand text-ink">
      <div className="wrap grid gap-12 py-16 md:grid-cols-[1.3fr_1fr_1fr_1.3fr]">
        <div>
          <Link href="/" aria-label="Arion Media Corp, home">
            <AmcLogo className="h-28 w-auto text-logo" />
          </Link>
          <p className="mt-5 max-w-xs text-mute-ink">
            Strategy and design that bring brands to life. Hybrid branding and ad film maker in
            Coimbatore.
          </p>
        </div>

        <nav aria-label="Pages">
          <h2 className="text-sm font-medium uppercase tracking-widest text-mute-ink">Pages</h2>
          <ul className="mt-5 space-y-3">
            {navLinks.map((l) => (
              <li key={l.href}>
                <Link href={l.href} className="hover:underline">
                  {l.label}
                </Link>
              </li>
            ))}
          </ul>
        </nav>

        <nav aria-label="Services">
          <h2 className="text-sm font-medium uppercase tracking-widest text-mute-ink">Services</h2>
          <ul className="mt-5 space-y-3">
            {services.slice(0, 6).map((s) => (
              <li key={s.slug}>
                <Link href={`/services/${s.slug}`} className="hover:underline">
                  {s.title}
                </Link>
              </li>
            ))}
          </ul>
        </nav>

        <div>
          <h2 className="text-sm font-medium uppercase tracking-widest text-mute-ink">Contact</h2>
          <address className="mt-5 flex flex-col gap-2 text-sm not-italic">
            <span>{contact.address}</span>
            <span>
              Sales:{" "}
              {contact.sales.map((n, i) => (
                <span key={n.href}>
                  {i > 0 && ", "}
                  <a href={n.href} className="hover:underline">
                    {n.label}
                  </a>
                </span>
              ))}
            </span>
            <span>
              Careers:{" "}
              {contact.careers.map((n, i) => (
                <span key={n.href}>
                  {i > 0 && ", "}
                  <a href={n.href} className="hover:underline">
                    {n.label}
                  </a>
                </span>
              ))}
            </span>
            <span>
              Office:{" "}
              <a href={contact.office.href} className="hover:underline">
                {contact.office.label}
              </a>
            </span>
            <a href={`mailto:${contact.email}`} className="hover:underline">
              {contact.email}
            </a>
          </address>
          <ul className="mt-6 flex gap-3">
            {socials.map((s) => (
              <li key={s.name}>
                <a
                  href={s.href}
                  aria-label={s.name}
                  className="flex h-10 w-10 items-center justify-center rounded-full bg-ink text-white transition hover:-translate-y-0.5 hover:bg-[#3a3a3a]"
                >
                  <SocialIcon name={s.icon} />
                </a>
              </li>
            ))}
          </ul>
        </div>
      </div>
      <p className="wrap border-t border-black/10 py-6 text-sm text-mute-ink">
        © 2026 Arion Media Corp. All rights reserved.
      </p>
    </footer>
  );
}
