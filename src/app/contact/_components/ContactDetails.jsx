import { ArrowUpRightIcon, EnvelopeIcon, MapPinIcon, PhoneIcon } from "@heroicons/react/24/outline";
import SocialIcon from "@/shared/ui/SocialIcon";
import { contact, socials } from "@/shared/data/site";

const mapsUrl = `https://www.google.com/maps/search/?api=1&query=${encodeURIComponent(contact.address)}`;

function Phones({ list }) {
  return list.map((n, i) => (
    <span key={n.href}>
      {i > 0 && " · "}
      <a href={n.href} className="hover:underline">
        {n.label}
      </a>
    </span>
  ));
}

function Row({ icon: Icon, title, children }) {
  return (
    <div className="flex gap-4">
      <Icon className="mt-1 h-6 w-6 shrink-0 text-mute" aria-hidden="true" />
      <div>
        <h2 className="text-sm font-medium uppercase tracking-widest text-mute">{title}</h2>
        <div className="mt-2 text-lg leading-relaxed">{children}</div>
      </div>
    </div>
  );
}

export default function ContactDetails() {
  return (
    <div data-reveal className="space-y-8">
      <Row icon={MapPinIcon} title="Visit us">
        <address className="not-italic">{contact.address}</address>
        <a
          href={mapsUrl}
          target="_blank"
          rel="noreferrer"
          className="mt-2 inline-flex items-center gap-1 text-sm text-mute underline underline-offset-4 hover:text-white"
        >
          Open in Google Maps
          <ArrowUpRightIcon className="h-4 w-4" aria-hidden="true" />
        </a>
      </Row>
      <Row icon={PhoneIcon} title="Sales enquiry">
        <Phones list={contact.sales} />
      </Row>
      <Row icon={PhoneIcon} title="Careers">
        <Phones list={contact.careers} />
      </Row>
      <Row icon={PhoneIcon} title="Office">
        <Phones list={[contact.office]} />
      </Row>
      <Row icon={EnvelopeIcon} title="Email">
        <a href={`mailto:${contact.email}`} className="hover:underline">
          {contact.email}
        </a>
      </Row>
      <ul className="flex gap-3">
        {socials.map((s) => (
          <li key={s.name}>
            <a
              href={s.href}
              aria-label={s.name}
              className="flex h-11 w-11 items-center justify-center rounded-full border border-white/25 transition hover:bg-white hover:text-ink"
            >
              <SocialIcon name={s.icon} />
            </a>
          </li>
        ))}
      </ul>
    </div>
  );
}
