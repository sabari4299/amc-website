import { industries } from "../_data";
import { delay } from "@/shared/lib/motion";

export default function PortfolioHero() {
  return (
    <header className="bg-paper pb-14 pt-36 text-ink sm:pb-20 sm:pt-44">
      <div className="wrap">
        <p className="fade-up text-sm font-medium uppercase tracking-widest text-mute-ink">
          Portfolio
        </p>
        <h1
          style={delay(1, 120)}
          className="fade-up mt-4 max-w-4xl text-5xl font-medium leading-[0.98] tracking-tight sm:text-8xl"
        >
          Brands that trust us.
        </h1>
        <p
          style={delay(2, 120)}
          className="fade-up mt-8 max-w-2xl text-lg leading-relaxed text-mute-ink sm:text-xl"
        >
          We have worked with enterprises of different sizes and industries.
        </p>
        <ul style={delay(3, 120)} className="fade-up mt-10 flex flex-wrap gap-3">
          {industries.map((name) => (
            <li
              key={name}
              className="rounded-full border border-ink/20 px-5 py-2 text-sm font-medium"
            >
              {name}
            </li>
          ))}
        </ul>
      </div>
    </header>
  );
}
