"use client";

import { useEffect, useRef, useState } from "react";
import Link from "next/link";
import { Bars3Icon, XMarkIcon } from "@heroicons/react/24/outline";
import { navLinks, contact } from "@/shared/data/site";

const pill =
  "inline-flex items-center gap-2 rounded-full bg-ink px-5 py-2.5 text-sm font-medium text-white ring-1 ring-white/25 transition hover:bg-[#2b2b2b]";
const pillIcon = "flex h-8 w-8 items-center justify-center rounded-full border border-white/60";

export default function Header() {
  const [open, setOpen] = useState(false);
  const closeRef = useRef(null);

  useEffect(() => {
    if (!open) return;
    document.body.style.overflow = "hidden";
    closeRef.current?.focus();
    const onKey = (e) => {
      if (e.key === "Escape") setOpen(false);
    };
    window.addEventListener("keydown", onKey);
    return () => {
      document.body.style.overflow = "";
      window.removeEventListener("keydown", onKey);
    };
  }, [open]);

  return (
    <>
      <header className="pointer-events-none fixed inset-x-0 top-0 z-40 flex items-center justify-between px-4 py-4 sm:px-8">
        <button
          type="button"
          onClick={() => setOpen(true)}
          aria-haspopup="dialog"
          aria-expanded={open}
          className={`${pill} pointer-events-auto pl-1.5`}
        >
          <span className={pillIcon}>
            <Bars3Icon className="h-4 w-4" aria-hidden="true" />
          </span>
          Menu
        </button>
        <Link href="/contact" className={`${pill} pointer-events-auto`}>
          Let’s Talk
        </Link>
      </header>

      {open && (
        <div
          role="dialog"
          aria-modal="true"
          aria-label="Menu"
          className="menu-in fixed inset-0 z-50 flex flex-col overflow-y-auto bg-night text-white"
        >
          <div className="flex items-center justify-between px-4 py-4 sm:px-8">
            <button
              ref={closeRef}
              type="button"
              onClick={() => setOpen(false)}
              className={`${pill} pl-1.5`}
            >
              <span className={pillIcon}>
                <XMarkIcon className="h-4 w-4" aria-hidden="true" />
              </span>
              Close
            </button>
            <Link href="/contact" onClick={() => setOpen(false)} className={pill}>
              Let’s Talk
            </Link>
          </div>

          <nav aria-label="Main" className="wrap flex flex-1 flex-col justify-center py-10">
            <ul>
              {navLinks.map((l, i) => (
                <li key={l.href} className="border-b border-white/10 first:border-t">
                  <Link
                    href={l.href}
                    onClick={() => setOpen(false)}
                    className="fade-up group flex items-baseline gap-5 py-4 text-4xl font-medium tracking-tight transition-colors hover:text-mute sm:py-5 sm:text-6xl"
                    style={{ "--d": `${i * 60}ms` }}
                  >
                    <span className="text-sm font-normal text-mute">0{i + 1}</span>
                    {l.label}
                  </Link>
                </li>
              ))}
            </ul>
          </nav>

          <p className="wrap pb-8 text-sm text-mute">
            <a href={`mailto:${contact.email}`} className="hover:text-white">
              {contact.email}
            </a>{" "}
            ·{" "}
            <a href={contact.sales[0].href} className="hover:text-white">
              {contact.sales[0].label}
            </a>
          </p>
        </div>
      )}
    </>
  );
}
