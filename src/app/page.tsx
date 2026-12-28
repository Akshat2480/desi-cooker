import { ArrowRight, Sprout } from "lucide-react";
import Image from "next/image";
import Link from "next/link";

export default function Home() {
  return (
    <main className="flex flex-1 flex-col bg-background text-secondary-800">
      <section className="relative mx-auto grid w-full max-w-7xl flex-1 items-center gap-10 px-5 py-12 sm:px-8 sm:py-16 md:grid-cols-2 md:gap-12 lg:gap-16 lg:px-10 lg:py-20">
        {/* Content */}
        <div className="relative z-10 min-w-0">
          <p className="mb-6 inline-flex max-w-full items-center gap-2 rounded-full border border-secondary-200 bg-secondary-50 px-3 py-2 text-[0.65rem] font-bold tracking-widest text-secondary-700 sm:mb-8 sm:gap-3 sm:px-4 sm:text-xs sm:tracking-[0.18em]">
            <Sprout aria-hidden="true" size={16} className="shrink-0" />
            PURE VEGETARIAN · HOMEMADE
          </p>

          <h1 className="font-oswald text-[clamp(3.25rem,15vw,5.5rem)] font-bold uppercase leading-[0.9] tracking-tight text-secondary-900 md:text-7xl lg:text-8xl xl:text-9xl">
            HOME
            <br />
            <span className="text-primary-600">COOKED.</span>
          </h1>

          <p className="mt-6 max-w-md text-base leading-7 text-secondary-600 sm:mt-8 sm:text-lg sm:leading-8 md:text-xl">
            Fresh vegetarian food, made with care. Dine in, get delivery, or
            pick up your order.
          </p>

          <div className="mt-8 flex flex-col items-start gap-4 sm:mt-10 sm:flex-row sm:flex-wrap sm:items-center sm:gap-6">
            <Link
              href="/menu"
              className="group inline-flex min-h-12 items-center justify-center gap-3 rounded-full bg-primary-600 px-7 py-3 text-sm font-bold tracking-wide text-white shadow-lg shadow-primary-600/20 transition-all duration-300 hover:-translate-y-1 hover:bg-primary-700 hover:shadow-xl focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-primary-600 sm:px-8 sm:py-4"
            >
              ORDER NOW
              <ArrowRight
                size={18}
                className="transition-transform duration-300 group-hover:translate-x-1"
              />
            </Link>
          </div>
        </div>

        {/* Image */}
        <div className="relative mx-auto mt-2 w-full min-w-0 max-w-135 md:mt-0">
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
          <div className="absolute -bottom-4 right-3 rounded-xl border border-secondary-100 bg-white px-4 py-2.5 shadow-lg sm:-bottom-5 sm:right-6 sm:px-5 sm:py-3">
            <p className="text-[0.65rem] font-bold tracking-widest text-primary-600 sm:text-xs">
              MADE WITH LOVE
            </p>
            <p className="mt-1 font-oswald text-base font-semibold text-secondary-900 sm:text-lg">
              Just like home.
            </p>
          </div>
        </div>
      </section>
    </main>
  );
}
