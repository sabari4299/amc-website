import CountUp from "@/shared/ui/CountUp";
import { stats } from "@/shared/data/stats";

export default function Stats() {
  return (
    <dl className="grid grid-cols-4 border-b border-white/10">
      {stats.map((s) => (
        <div
          key={s.label}
          data-reveal
          className="border-l border-white/10 px-2 py-8 text-center first:border-l-0 sm:py-12"
        >
          <dd className="text-3xl font-medium tabular-nums sm:text-6xl lg:text-7xl">
            <CountUp value={s.value} />
            <span className="ml-0.5 align-top text-base font-normal sm:text-2xl">+</span>
          </dd>
          <dt className="mt-3 text-[0.7rem] text-mute sm:text-base">{s.label}</dt>
        </div>
      ))}
    </dl>
  );
}
