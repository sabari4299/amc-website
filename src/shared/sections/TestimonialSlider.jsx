"use client";

import { useState } from "react";
import Image from "next/image";

// Quote, name and dots. `items` come from Testimonials.jsx (which also looks up each photo).
export default function TestimonialSlider({ items }) {
  const [index, setIndex] = useState(0);
  const t = items[index];

  return (
    <div className="grid gap-8 md:grid-cols-[14rem_1fr] md:items-center">
      <div className="relative mx-auto h-44 w-44 sm:h-52 sm:w-52">
        <svg
          viewBox="0 0 200 200"
          className="spin-slow absolute inset-0 animate-[spin_40s_linear_infinite]"
          aria-hidden="true"
        >
          <defs>
            <path id="circle-text" d="M100,100 m-80,0 a80,80 0 1,1 160,0 a80,80 0 1,1 -160,0" />
          </defs>
          <text fill="#fff" fontSize="15" letterSpacing="5.2">
            <textPath href="#circle-text">
              ~ Testimonial ~ TRUSTED BY CLIENT ~ Testimonial ~ TRUSTED BY CLIENT
            </textPath>
          </text>
        </svg>
        <span
          className="absolute inset-0 flex items-center justify-center text-[7rem] font-bold leading-none"
          aria-hidden="true"
        >
          ”
        </span>
      </div>

      <figure>
        <blockquote className="text-xl leading-snug sm:text-3xl">“{t.quote}”</blockquote>
        <figcaption className="mt-8 flex items-center justify-between gap-4 border-t border-white/20 pt-6">
          <span className="flex items-center gap-4">
            {t.avatar ? (
              <Image
                src={t.avatar}
                alt=""
                width={56}
                height={56}
                unoptimized={t.avatar.endsWith(".svg")}
                className="h-14 w-14 rounded-full object-cover"
              />
            ) : (
              <span
                className="flex h-14 w-14 items-center justify-center rounded-full bg-white/90 text-xl font-bold text-ink"
                aria-hidden="true"
              >
                {t.name.charAt(0)}
              </span>
            )}
            <span>
              <span className="block text-lg font-medium">{t.name}</span>
              <span className="block text-sm text-mute">{t.role}</span>
            </span>
          </span>

          {items.length > 1 && (
            <span className="flex gap-2" role="group" aria-label="Choose testimonial">
              {items.map((item, i) => (
                <button
                  key={item.slug}
                  type="button"
                  onClick={() => setIndex(i)}
                  aria-label={`Show testimonial ${i + 1}`}
                  aria-current={i === index}
                  className={`h-2.5 w-2.5 rounded-full border border-white transition ${
                    i === index ? "bg-white" : "bg-transparent"
                  }`}
                />
              ))}
            </span>
          )}
        </figcaption>
      </figure>
    </div>
  );
}
