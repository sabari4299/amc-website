import Stats from "@/shared/sections/Stats";

export default function Intro() {
  return (
    <section id="intro" className="bg-night pb-24 pt-14 text-white sm:pt-20">
      <div className="wrap">
        <h2
          data-reveal
          className="max-w-4xl text-3xl font-medium leading-tight tracking-tight sm:text-5xl lg:text-6xl"
        >
          Using Strategy and Design to Bring Brands to Life
        </h2>
        <p data-reveal className="mt-6 max-w-2xl text-base leading-relaxed text-mute sm:text-xl">
          Welcome to Arion Media Corp. We’re more than an agency; we’re a dedicated team of
          thinkers, creators, and problem-solvers committed to producing outstanding results.
          Together, we craft experiences that leave a lasting impact on our clients and the
          communities they serve.
        </p>
      </div>
      <div className="mt-14">
        <Stats />
      </div>
    </section>
  );
}
