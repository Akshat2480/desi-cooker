import { ArrowRight, Clock3, MapPin, Phone, ShoppingBag } from "lucide-react";
import Link from "next/link";

const locationUrl =
  "https://www.google.com/maps?cid=14800623893352137544&g_mp=CiVnb29nbGUubWFwcy5wbGFjZXMudjEuUGxhY2VzLkdldFBsYWNlEAMYASAF";

export default function ContactPage() {
  return (
    <main className="flex flex-1 items-center bg-background px-5 py-12 text-secondary-800 sm:px-8 sm:py-16 lg:px-10 lg:py-20">
      <section className="mx-auto grid w-full max-w-7xl items-center gap-10 md:grid-cols-[1.1fr_0.9fr] md:gap-16">
        <div className="min-w-0">
          <p className="mb-4 text-xs font-bold tracking-[0.2em] text-primary-600">
            CONTACT
          </p>

          <h1 className="font-oswald text-5xl font-bold uppercase leading-none text-secondary-900 sm:text-6xl lg:text-7xl">
            Visit Desi Cooker.
          </h1>

          <p className="mt-6 max-w-xl text-base leading-7 text-secondary-600 sm:text-lg sm:leading-8">
            Near Libra, Khanna. Dine in, pick up, or call to ask about delivery.
          </p>

          <div className="mt-9 flex flex-col gap-6 sm:mt-10 sm:gap-7">
            <div className="flex gap-4">
              <span className="flex size-11 shrink-0 items-center justify-center rounded-full bg-primary-50 text-primary-600">
                <MapPin aria-hidden="true" size={20} />
              </span>
              <div>
                <h2 className="font-bold text-secondary-900">Our location</h2>
                <p className="mt-1 text-sm leading-6 text-secondary-600">
                  Near Libra, Khanna, Punjab
                </p>
                <Link
                  href={locationUrl}
                  target="_blank"
                  rel="noopener noreferrer"
                  className="mt-2 inline-flex items-center gap-1 text-sm font-semibold text-primary-600 underline decoration-primary-300 underline-offset-4 transition-colors hover:text-primary-700"
                >
                  Open in Google Maps
                  <ArrowRight aria-hidden="true" size={15} />
                </Link>
              </div>
            </div>

            <div className="flex gap-4">
              <span className="flex size-11 shrink-0 items-center justify-center rounded-full bg-primary-50 text-primary-600">
                <Clock3 aria-hidden="true" size={20} />
              </span>
              <div>
                <h2 className="font-bold text-secondary-900">Opening hours</h2>
                <p className="mt-1 text-sm leading-6 text-secondary-600">
                  10:00 AM – 8:00 PM
                </p>
              </div>
            </div>

            <div className="flex gap-4">
              <span className="flex size-11 shrink-0 items-center justify-center rounded-full bg-primary-50 text-primary-600">
                <Phone aria-hidden="true" size={20} />
              </span>
              <div>
                <h2 className="font-bold text-secondary-900">Call us</h2>
                <Link
                  href="tel:+917696334223"
                  className="mt-1 inline-block text-sm text-secondary-600 underline decoration-secondary-300 underline-offset-4 transition-colors hover:text-primary-600"
                >
                  +91 76963 34223
                </Link>
              </div>
            </div>

            <div className="flex gap-4">
              <span className="flex size-11 shrink-0 items-center justify-center rounded-full bg-primary-50 text-primary-600">
                <ShoppingBag aria-hidden="true" size={20} />
              </span>
              <div>
                <h2 className="font-bold text-secondary-900">
                  Delivery, dine-in &amp; pickup
                </h2>
                <p className="mt-1 max-w-md text-sm leading-6 text-secondary-600">
                  Dine in or pick up your order. Call to check delivery to your
                  location.
                </p>
              </div>
            </div>
          </div>

          <Link
            href="/menu"
            className="mt-9 inline-flex min-h-12 items-center justify-center gap-3 rounded-full bg-secondary-800 px-6 py-3 text-sm font-bold text-white transition-colors hover:bg-primary-600 focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-primary-600 sm:mt-10 sm:px-7"
          >
            VIEW THE MENU
            <ArrowRight aria-hidden="true" size={18} />
          </Link>
        </div>

        <aside className="min-w-0 rounded-3xl border border-secondary-100 bg-white p-6 shadow-sm sm:p-8 lg:p-10">
          <p className="text-xs font-bold tracking-[0.18em] text-primary-600">
            QUESTIONS?
          </p>
          <h2 className="mt-3 font-oswald text-3xl font-semibold text-secondary-900 sm:text-4xl">
            Call us.
          </h2>
          <p className="mt-4 text-sm leading-7 text-secondary-600 sm:text-base">
            Need help with an order? We’re happy to help.
          </p>
          <div className="mt-7 border-t border-secondary-100 pt-5">
            <p className="text-xs font-semibold uppercase tracking-wider text-secondary-500">
              +91 76963 34223
            </p>
          </div>
        </aside>
      </section>
    </main>
  );
}
