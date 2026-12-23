import Media from "@/shared/ui/Media";
import { findImage, findVideo } from "@/shared/lib/assets";

// Big statement on sand. Optional picture or video: public/images/about/intro.jpg or public/videos/about/intro.mp4
export default function Manifesto() {
  const hasMedia = Boolean(findImage("about/intro") || findVideo("about/intro"));

  return (
    <section id="story" className="bg-sand text-ink">
      <div className="wrap py-20 sm:py-28">
        <p
          data-reveal
          className="max-w-5xl text-3xl font-medium leading-tight tracking-tight sm:text-5xl lg:text-6xl"
        >
          Step into the world of innovative concepts.{" "}
          <span className="text-mute-ink">
            You only need to give us a glimpse of what you want. Team AMC will plan, create and
            implement the branding and present your message to the world.
          </span>
        </p>
        <p data-reveal className="mt-10 max-w-xl text-lg leading-relaxed text-mute-ink">
          Together, we craft experiences that leave a lasting impact on our clients and the
          communities they serve.
        </p>
        {hasMedia && (
          <div data-reveal className="relative mt-14 aspect-[16/8] overflow-hidden rounded-3xl">
            <Media name="about/intro" alt="The Arion Media Corp team" sizes="100vw" />
          </div>
        )}
      </div>
    </section>
  );
}
