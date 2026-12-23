import Link from "next/link";

export default function Cta() {
  return (
    <section className="bg-night text-white">
      <div className="wrap border-t border-white/10 py-20 sm:py-28">
        <p data-reveal className="text-sm font-medium uppercase tracking-widest text-mute">
          Start a project
        </p>
        <h2
          data-reveal
          className="mt-4 max-w-3xl text-4xl font-medium leading-[1.05] tracking-tight sm:text-6xl"
        >
          Let’s make something great happen.
        </h2>
        <p data-reveal className="mt-6 max-w-xl text-lg text-mute">
          Get in touch with us today and we will help elevate your business.
        </p>
        <Link href="/contact" className="btn btn-light mt-10">
          Let’s Talk
        </Link>
      </div>
    </section>
  );
}
