"use client";

import { Menu, X } from "lucide-react";
import Link from "next/link";
import { useState } from "react";

const navLinks = [
  { label: "ORDER", href: "/menu" },
  { label: "CONTACT", href: "/contact" },
];

export default function Navigation() {
  const [isOpen, setIsOpen] = useState(false);

  return (
    <nav aria-label="Main navigation" className="relative">
      <ul className="hidden items-center gap-8 text-xs font-semibold tracking-[0.18em] md:flex">
        {navLinks.map(({ label, href }) => (
          <li key={href}>
            <Link
              href={href}
              className="rounded-sm transition-colors hover:text-primary-500 focus-visible:outline-2 focus-visible:outline-offset-4 focus-visible:outline-primary-500"
            >
              {label}
            </Link>
          </li>
        ))}
      </ul>

      <button
        type="button"
        aria-label={isOpen ? "Close navigation menu" : "Open navigation menu"}
        aria-expanded={isOpen}
        aria-controls="mobile-navigation"
        onClick={() => setIsOpen((open) => !open)}
        className="flex h-11 w-11 items-center justify-center rounded-full text-secondary-800 transition-colors hover:bg-secondary-50 focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-primary-500 md:hidden"
      >
        {isOpen ? <X size={22} /> : <Menu size={22} />}
      </button>

      {isOpen && (
        <ul
          id="mobile-navigation"
          className="absolute right-0 top-full z-50 mt-3 flex min-w-44 flex-col gap-1 rounded-2xl border border-secondary-100 bg-white p-2 text-sm font-semibold tracking-wider text-secondary-800 shadow-xl md:hidden"
        >
          {navLinks.map(({ label, href }) => (
            <li key={href}>
              <Link
                href={href}
                onClick={() => setIsOpen(false)}
                className="block rounded-xl px-4 py-3 transition-colors hover:bg-secondary-50 hover:text-primary-600 focus-visible:outline-2 focus-visible:outline-primary-500"
              >
                {label}
              </Link>
            </li>
          ))}
        </ul>
      )}
    </nav>
  );
}
