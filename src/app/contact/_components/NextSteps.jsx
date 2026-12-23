import { steps } from "../_data";

export default function NextSteps() {
  return (
    <section className="bg-sand py-16 text-ink sm:py-24">
      <div className="wrap">
        <h2 data-reveal className="text-3xl font-medium tracking-tight sm:text-5xl">
          What happens next
        </h2>
        <ol className="mt-12 grid gap-10 md:grid-cols-3 md:gap-8">
          {steps.map((s, i) => (
            <li key={s.title} data-reveal className="border-t border-ink/20 pt-6">
              <span className="text-6xl font-bold leading-none text-logo/30">0{i + 1}</span>
              <h3 className="mt-6 text-2xl font-medium">{s.title}</h3>
              <p className="mt-3 max-w-xs leading-relaxed text-mute-ink">{s.text}</p>
            </li>
          ))}
        </ol>
      </div>
    </section>
  );
}
