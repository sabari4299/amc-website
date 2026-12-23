import ContactIntro from "./_components/ContactIntro";
import ContactDetails from "./_components/ContactDetails";
import ContactForm from "./_components/ContactForm";
import NextSteps from "./_components/NextSteps";

export const metadata = {
  title: "Contact",
  description:
    "Talk to Arion Media Corp in Coimbatore. Share a glimpse of what you want and our team will plan, create and implement it.",
};

export default function ContactPage() {
  return (
    <>
      <section className="grid lg:grid-cols-2">
        <div className="bg-night px-4 pb-16 pt-36 text-white sm:px-8 lg:px-14 lg:pb-24 lg:pt-44">
          <ContactIntro />
          <ContactDetails />
        </div>
        <div className="bg-paper px-4 py-16 text-ink sm:px-8 lg:px-14 lg:pb-24 lg:pt-44">
          <div data-reveal className="mx-auto max-w-xl">
            <h2 className="mb-8 text-3xl font-medium tracking-tight sm:text-4xl">
              Tell us your idea
            </h2>
            <ContactForm />
          </div>
        </div>
      </section>
      <NextSteps />
    </>
  );
}
