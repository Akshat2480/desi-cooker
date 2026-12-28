"use client";

import { useCart } from "@/context/cartContext";
import { Menu, ShoppingBag, X } from "lucide-react";
import Link from "next/link";
import { useState } from "react";

const navLinks = [
  { label: "MENU", href: "/menu" },
  { label: "CONTACT", href: "/contact" },
];

type CartLinkProps = {
  compact?: boolean;
  onClick?: () => void;
};

function CartLink({ compact = false, onClick }: CartLinkProps) {
  const { itemCount, isDrawerOpen, openDrawer } = useCart();
  const hasItems = itemCount > 0;

  return (
    <button
      type="button"
      onClick={() => {
        onClick?.();
        openDrawer();
      }}
      aria-haspopup="dialog"
      aria-expanded={isDrawerOpen}
      aria-label={`Open cart, ${itemCount} ${itemCount === 1 ? "item" : "items"}`}
      className={`relative inline-flex h-10 cursor-pointer items-center justify-center gap-2 rounded-full transition-colors focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-primary-600 ${
        compact ? "w-10" : "px-4 text-xs font-semibold tracking-[0.14em]"
      } ${
        hasItems
          ? "bg-primary-600 text-white shadow-sm hover:bg-primary-700"
          : "border border-secondary-200 bg-white text-secondary-800 hover:border-primary-600/30 hover:bg-primary-50 hover:text-primary-700"
      }`}
    >
      <ShoppingBag size={18} aria-hidden="true" />

      {!compact && <span>CART</span>}

      {hasItems && (
        <span
          aria-hidden="true"
          className={`flex items-center justify-center rounded-full text-[11px] font-bold leading-none tabular-nums ${
            compact
              ? "absolute -right-1 -top-1 size-5 bg-secondary-900 text-white ring-2 ring-white"
              : "min-w-5 bg-white/20 px-1.5 py-1 text-white"
          }`}
        >
          {itemCount}
        </span>
      )}
    </button>
  );
}

export default function Navigation() {
  const [isOpen, setIsOpen] = useState(false);

  return (
    <nav aria-label="Main navigation" className="relative">
      <ul className="hidden items-center gap-8 text-xs font-semibold tracking-[0.18em] md:flex">
        {navLinks.map(({ label, href }) => (
          <li key={href}>
            <Link
              href={href}
              className="inline-flex min-h-10 items-center rounded-full px-3 text-secondary-800 transition-colors hover:bg-secondary-50 hover:text-primary-600 focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-primary-600"
            >
              {label}
            </Link>
          </li>
        ))}
        <li>
          <CartLink />
        </li>
      </ul>

      <div className="flex items-center gap-1.5 md:hidden">
        <CartLink compact onClick={() => setIsOpen(false)} />

        <button
          type="button"
          aria-label={isOpen ? "Close navigation menu" : "Open navigation menu"}
          aria-expanded={isOpen}
          aria-controls="mobile-navigation"
          onClick={() => setIsOpen((open) => !open)}
          className="flex h-11 w-11 items-center justify-center rounded-full text-secondary-800 transition-colors hover:bg-secondary-50 focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-primary-600"
        >
          {isOpen ? <X size={22} /> : <Menu size={22} />}
        </button>
      </div>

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
                className="block rounded-xl px-4 py-3 text-secondary-800 transition-colors hover:bg-secondary-50 hover:text-primary-600 focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-primary-600"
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
