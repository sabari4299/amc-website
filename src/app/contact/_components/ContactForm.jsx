"use client";

import { useState } from "react";
import { services } from "@/shared/data/services";

const field =
  "w-full rounded-xl border border-black/10 bg-fog px-4 py-3 text-base text-ink placeholder:text-mute-ink/70";

export default function ContactForm() {
  const [sent, setSent] = useState(false);

  function handleSubmit(e) {
    e.preventDefault();
    // TODO: send the data to your backend / email service / CRM here.
    // const data = Object.fromEntries(new FormData(e.currentTarget));
    setSent(true);
  }

  if (sent) {
    return (
      <div role="status" className="rounded-2xl bg-fog p-6 text-ink">
        <p className="text-xl font-medium">Thank you, we got your message.</p>
        <p className="mt-2 text-mute-ink">Our team will get back to you shortly.</p>
      </div>
    );
  }

  return (
    <form onSubmit={handleSubmit} className="space-y-4 text-ink">
      <div className="grid gap-4 sm:grid-cols-2">
        <div>
          <label htmlFor="name" className="mb-1.5 block text-sm font-medium">
            Your name
          </label>
          <input id="name" name="name" type="text" required autoComplete="name" className={field} />
        </div>
        <div>
          <label htmlFor="phone" className="mb-1.5 block text-sm font-medium">
            Phone number
          </label>
          <input id="phone" name="phone" type="tel" required autoComplete="tel" className={field} />
        </div>
      </div>
      <div>
        <label htmlFor="email" className="mb-1.5 block text-sm font-medium">
          Email
        </label>
        <input id="email" name="email" type="email" autoComplete="email" className={field} />
      </div>
      <div>
        <label htmlFor="service" className="mb-1.5 block text-sm font-medium">
          What do you need?
        </label>
        <select id="service" name="service" defaultValue="" className={field}>
          <option value="">Choose a service (optional)</option>
          {services.map((s) => (
            <option key={s.slug} value={s.title}>
              {s.title}
            </option>
          ))}
        </select>
      </div>
      <div>
        <label htmlFor="message" className="mb-1.5 block text-sm font-medium">
          Tell us about your idea
        </label>
        <textarea id="message" name="message" rows={4} className={`${field} resize-none`} />
      </div>
      <button type="submit" className="btn btn-dark w-full justify-center">
        Send message
      </button>
    </form>
  );
}
