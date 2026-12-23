import { delay } from "@/shared/lib/motion";

export default function BlogHero() {
  return (
    <header className="bg-paper pb-10 pt-36 text-logo sm:pt-44">
      <div className="wrap flex flex-wrap items-end justify-between gap-8">
        <h1 className="fade-up text-[26vw] font-bold leading-[0.8] tracking-tight sm:text-[18vw]">
          Blog
        </h1>
        <p
          style={delay(1, 120)}
          className="fade-up max-w-xs pb-2 text-lg leading-relaxed text-mute-ink"
        >
          A dedicated platform for sharing insights, trends, and expert tips in the world of design.
        </p>
      </div>
    </header>
  );
}
