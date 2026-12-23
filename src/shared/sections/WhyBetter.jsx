import { whyBetter } from "@/shared/data/why-better";

export default function WhyBetter() {
  return (
    <section className="relative -mt-8 rounded-t-[2rem] bg-paper pb-20 pt-14 text-ink sm:pt-20">
      <div className="wrap">
        <h2 data-reveal className="text-3xl font-bold tracking-tight sm:text-5xl">
          Why Are We Better?
        </h2>
        <p
          data-reveal
          className="mt-5 max-w-2xl text-base leading-relaxed text-mute-ink sm:text-xl"
        >
          Thank you for considering Arion Media Corporation for your next project. We’re excited
          about the opportunity to help elevate your business. Get in touch with us today and let’s
          make something great happen!
        </p>

        <ol className="mt-12 space-y-4">
          {whyBetter.map((item, i) => (
            <li
              key={item.title}
              data-reveal
              className="group grid gap-4 rounded-xl bg-fog p-5 transition-colors duration-300 hover:bg-night sm:p-7 md:grid-cols-[7rem_1fr_1.5fr] md:items-center md:gap-8"
            >
              <span className="outline-num text-5xl font-bold leading-none sm:text-6xl">
                {String(i + 1).padStart(2, "0")}
              </span>
              <h3 className="text-xl font-medium uppercase leading-snug transition-colors duration-300 group-hover:text-white sm:text-2xl">
                {item.title}
              </h3>
              <p className="text-sm leading-relaxed text-mute-ink transition-colors duration-300 group-hover:text-white/70 sm:text-base">
                {item.text}
              </p>
            </li>
          ))}
        </ol>
      </div>
    </section>
  );
}
