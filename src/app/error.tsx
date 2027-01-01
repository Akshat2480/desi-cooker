"use client";

import { Home, RotateCcw, AlertCircle } from "lucide-react";
import Link from "next/link";
import { useEffect } from "react";

type ErrorProps = {
  error: unknown;
  retry: () => void;
};

export default function Error({ error, retry }: ErrorProps) {
  useEffect(() => {
    console.error(error);
  }, [error]);

  const digest =
    error &&
    typeof error === "object" &&
    "digest" in error &&
    typeof error.digest === "string"
      ? error.digest
      : undefined;

  return (
    <main className="flex flex-1 items-center justify-center bg-background px-5 py-16 text-secondary-800 sm:px-8 sm:py-24 lg:px-10">
      <section className="w-full max-w-lg rounded-3xl border border-secondary-100 bg-white p-8 text-center shadow-sm sm:p-10">
        <span className="mx-auto flex size-14 items-center justify-center rounded-full bg-primary-50 text-primary-600 ring-1 ring-inset ring-primary-200">
          <AlertCircle aria-hidden="true" size={26} />
        </span>

        <p className="mt-6 text-xs font-bold tracking-[0.18em] text-primary-600">
          SOMETHING WENT WRONG
        </p>

        <h1 className="mt-3 font-oswald text-3xl font-bold tracking-tight text-secondary-900 sm:text-4xl">
          We hit a small snag.
        </h1>

        <p className="mx-auto mt-3 max-w-sm text-sm leading-6 text-secondary-600 sm:text-base">
          Sorry about that — something unexpected happened while loading this
          page. Please try again.
        </p>

        {digest && (
          <p className="mt-4 text-xs text-secondary-500">
            Reference:{" "}
            <code className="rounded bg-secondary-50 px-1.5 py-0.5 font-mono text-secondary-700">
              {digest}
            </code>
          </p>
        )}

        <div className="mt-8 flex flex-col gap-3 sm:flex-row sm:justify-center">
          <button
            type="button"
            onClick={() => retry()}
            className="inline-flex min-h-11 cursor-pointer items-center justify-center gap-2 rounded-full bg-primary-600 px-6 text-sm font-bold text-white shadow-sm transition-colors hover:bg-primary-700 focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-primary-600"
          >
            <RotateCcw aria-hidden="true" size={16} />
            Try again
          </button>

          <Link
            href="/"
            className="inline-flex min-h-11 items-center justify-center gap-2 rounded-full border border-secondary-200 bg-white px-6 text-sm font-semibold text-secondary-800 transition-colors hover:border-primary-300 hover:bg-primary-50 hover:text-primary-700 focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-primary-600"
          >
            <Home aria-hidden="true" size={16} />
            Back to home
          </Link>
        </div>

        <div className="mt-8 border-t border-secondary-100 pt-5">
          <a
            href="tel:+917696334223"
            className="inline-block text-xs font-semibold text-secondary-800 transition-colors hover:text-primary-700"
          >
            Need help? Call{" "}
            <span className="underline decoration-secondary-300 underline-offset-4">
              +91 76963 34223
            </span>
          </a>
        </div>
      </section>
    </main>
  );
}
