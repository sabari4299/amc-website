import { approach } from "../_data";

// Left side stays in view while the three points scroll past on the right.
export default function Approach() {
  return (
    <div className="wrap grid gap-12 py-20 sm:py-28 lg:grid-cols-[1fr_1.6fr]">
      <div className="lg:sticky lg:top-28 lg:self-start">
        <p data-reveal className="text-sm font-medium uppercase tracking-widest text-mute">
          How we work
        </p>
        <h2
          data-reveal
          className="mt-4 text-5xl font-medium leading-none tracking-tight sm:text-7xl"
        >
          Our approach
        </h2>
      </div>

      <ol className="divide-y divide-white/10 border-y border-white/10">
        {approach.map((a, i) => (
          <li
            key={a.title}
            data-reveal
            className="grid gap-5 py-10 sm:grid-cols-[6rem_1fr] sm:py-14"
          >
            <span className="outline-text text-6xl font-bold leading-none">0{i + 1}</span>
            <div>
              <h3 className="text-3xl font-medium sm:text-4xl">{a.title}</h3>
              <p className="mt-4 max-w-lg text-lg leading-relaxed text-mute">{a.text}</p>
            </div>
          </li>
        ))}
      </ol>
    </div>
  );
}
