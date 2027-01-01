import type { Metadata } from "next";
import { ArrowRight, Home, UtensilsCrossed } from "lucide-react";
import Link from "next/link";

export const metadata: Metadata = {
  title: "Page Not Found | Desi Cooker",
  description: "The page you are looking for could not be found.",
};

export default function NotFound() {
  return (
    <main className="flex flex-1 items-center justify-center bg-background px-5 py-16 text-secondary-800 sm:px-8 sm:py-24 lg:px-10">
      <section className="w-full max-w-lg rounded-3xl border border-secondary-100 bg-white p-8 text-center shadow-sm sm:p-10">
        <span className="mx-auto flex size-14 items-center justify-center rounded-full bg-secondary-50 text-secondary-600 ring-1 ring-inset ring-secondary-200">
          <UtensilsCrossed aria-hidden="true" size={26} />
        </span>

        <p className="mt-6 text-xs font-bold tracking-[0.18em] text-secondary-600">
          404 · PAGE NOT FOUND
        </p>

        <h1 className="mt-3 font-oswald text-3xl font-bold tracking-tight text-secondary-900 sm:text-4xl">
          Looks like this dish isn’t on the menu.
        </h1>

        <p className="mx-auto mt-3 max-w-sm text-sm leading-6 text-secondary-600 sm:text-base">
          The page you’re looking for may have moved or doesn’t exist. Head back
          to the menu or return home.
        </p>

        <div className="mt-8 flex flex-col gap-3 sm:flex-row sm:justify-center">
          <Link
            href="/menu"
            className="inline-flex min-h-11 items-center justify-center gap-2 rounded-full bg-primary-600 px-6 text-sm font-bold text-white shadow-sm transition-colors hover:bg-primary-700 focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-primary-600"
          >
            Browse menu
            <ArrowRight aria-hidden="true" size={16} />
          </Link>

          <Link
            href="/"
            className="inline-flex min-h-11 items-center justify-center gap-2 rounded-full border border-secondary-200 bg-white px-6 text-sm font-semibold text-secondary-800 transition-colors hover:border-primary-300 hover:bg-primary-50 hover:text-primary-700 focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-primary-600"
          >
            <Home aria-hidden="true" size={16} />
            Back to home
          </Link>
        </div>
      </section>
    </main>
  );
}
