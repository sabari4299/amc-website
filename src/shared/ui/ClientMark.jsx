import Image from "next/image";
import { findImage } from "@/shared/lib/assets";

const sizes = {
  sm: { text: "text-lg", logo: "h-7" },
  md: { text: "text-xl sm:text-2xl", logo: "h-9" },
  lg: { text: "text-3xl sm:text-4xl", logo: "h-14" },
};

// Client logo from public/images/clients/<slug>.svg (or .png, .webp). Until the file exists it shows the
// client's name as text. tone="dark" means the logo sits on a dark background, so it is turned white.
export default function ClientMark({ client, tone = "light", size = "md" }) {
  const logo = findImage(`clients/${client.slug}`);
  const s = sizes[size];

  if (logo) {
    return (
      <Image
        src={logo}
        alt={client.name}
        width={200}
        height={80}
        unoptimized={logo.endsWith(".svg")}
        className={`${s.logo} w-auto max-w-none ${tone === "dark" ? "brightness-0 invert" : ""}`}
      />
    );
  }

  return (
    <span title={client.name} className={`whitespace-nowrap font-bold tracking-tight ${s.text}`}>
      {client.mark}
    </span>
  );
}
