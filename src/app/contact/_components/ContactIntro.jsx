import { delay } from "@/shared/lib/motion";

export default function ContactIntro() {
  return (
    <div className="mb-14">
      <p className="fade-up text-sm font-medium uppercase tracking-widest text-mute">Contact</p>
      <h1
        style={delay(1, 120)}
        className="fade-up mt-4 text-6xl font-medium leading-[0.92] tracking-tight sm:text-8xl"
      >
        Let’s talk.
      </h1>
      <p style={delay(2, 120)} className="fade-up mt-6 max-w-md text-lg leading-relaxed text-mute">
        Give us a glimpse of what you want and Team AMC will plan, create and implement the rest.
      </p>
    </div>
  );
}
