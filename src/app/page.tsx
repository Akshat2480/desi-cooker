import { ArrowRight, Sprout } from "lucide-react";
import Image from "next/image";
import Link from "next/link";

export default function Home() {
  return (
    <main className="flex flex-1 flex-col bg-[#fafaf7] text-secondary-700">
      <section className="relative mx-auto grid w-full max-w-7xl flex-1 items-center gap-10 px-5 py-12 sm:px-8 sm:py-16 md:grid-cols-2 md:gap-12 lg:gap-16 lg:px-10 lg:py-20">
        {/* Content */}
        <div className="relative z-10">
          <p className="mb-6 inline-flex max-w-full items-center gap-2 rounded-full border border-primary-300 bg-primary-50 px-3 py-2 text-[0.65rem] font-bold tracking-[0.12em] text-secondary-600 sm:mb-8 sm:gap-3 sm:px-4 sm:text-xs sm:tracking-[0.18em]">
            <Sprout size={16} className="shrink-0" />
            PURE VEGETARIAN · HOMEMADE
          </p>

          <h1 className="font-oswald text-[clamp(3.5rem,16vw,6rem)] font-bold uppercase leading-[0.9] tracking-tight text-secondary-700 md:text-8xl lg:text-9xl">
            HOME
            <br />
            <span className="text-primary-500">COOKED.</span>
          </h1>

          <p className="mt-6 max-w-md text-base leading-7 text-secondary-600 sm:mt-8 sm:text-lg sm:leading-8 md:text-xl">
            Food that feels like home. Fresh, comforting vegetarian meals,
            thoughtfully prepared with love and served straight from our
            kitchen.
          </p>

          <div className="mt-8 flex flex-col items-start gap-4 sm:mt-10 sm:flex-row sm:flex-wrap sm:items-center sm:gap-6">
            <Link
              href="/menu"
              className="group inline-flex min-h-12 items-center justify-center gap-3 rounded-full bg-primary-500 px-7 py-3 text-sm font-bold tracking-wide text-white shadow-lg shadow-primary-500/20 transition-all duration-300 hover:-translate-y-1 hover:bg-primary-600 hover:shadow-xl sm:px-8 sm:py-4"
            >
              ORDER NOW
              <ArrowRight
                size={18}
                className="transition-transform duration-300 group-hover:translate-x-1"
              />
            </Link>

            <span className="text-sm font-medium text-secondary-700">
              Made fresh, served warm.
            </span>
          </div>
        </div>

        {/* Image */}
        <div className="relative mx-auto mt-2 w-full max-w-135 md:mt-0">
          <div className="relative aspect-4/3 overflow-hidden rounded-3xl sm:aspect-square sm:rounded-4xl">
            <Image
              src="/thali-landing.png"
              alt="A delicious homemade Indian vegetarian thali"
              fill
              sizes="(max-width: 768px) 100vw, 50vw"
              className="object-cover transition-transform duration-700 hover:scale-105"
            />
          </div>

          {/* Small decorative label */}
          <div className="absolute -bottom-4 right-3 rounded-xl bg-white px-4 py-2.5 shadow-lg sm:-bottom-5 sm:right-6 sm:px-5 sm:py-3">
            <p className="text-[0.65rem] font-bold tracking-widest text-primary-500 sm:text-xs">
              MADE WITH LOVE
            </p>
            <p className="mt-1 font-oswald text-base font-semibold text-secondary-700 sm:text-lg">
              Just like home.
            </p>
          </div>
        </div>
      </section>
    </main>
  );
}
