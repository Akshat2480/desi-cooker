import { Clock3, MapPin, Phone } from "lucide-react";
import Link from "next/link";

export default function Footer() {
  return (
    <footer className="bg-secondary-800 text-white">
      <div className="mx-auto grid w-full max-w-7xl gap-8 px-5 py-12 sm:px-8 sm:py-14 md:grid-cols-2 md:items-center lg:px-10">
        <div>
          <Link
            href="/"
            className="inline-flex items-center font-oswald text-2xl font-bold tracking-wide transition-colors hover:text-primary-300"
          >
            Desi Cooker<span className="text-primary-400">.</span>
          </Link>
          <p className="mt-3 max-w-xs text-sm leading-6 text-white/70">
            Fresh vegetarian food, made with care.
          </p>
        </div>

        <div className="md:justify-self-end">
          <h2 className="text-xs font-bold uppercase tracking-[0.18em] text-white/50">
            Visit us
          </h2>
          <div className="mt-4 flex flex-col gap-3 text-sm text-white/80">
            <p className="flex items-start gap-3">
              <MapPin
                aria-hidden="true"
                size={17}
                className="mt-0.5 shrink-0 text-primary-300"
              />
              <span>Near Libra, Khanna, Punjab</span>
            </p>
            <p className="flex items-start gap-3">
              <Clock3
                aria-hidden="true"
                size={17}
                className="mt-0.5 shrink-0 text-primary-300"
              />
              <span>Open 10 AM – 8 PM</span>
            </p>
            <Link
              href="tel:+917696334223"
              className="flex items-start gap-3 transition-colors hover:text-primary-300"
            >
              <Phone
                aria-hidden="true"
                size={17}
                className="mt-0.5 shrink-0 text-primary-300"
              />
              <span>+91 76963 34223</span>
            </Link>
          </div>
        </div>
      </div>

      <div className="border-t border-white/10">
        <div className="mx-auto flex w-full max-w-7xl flex-col gap-2 px-5 py-4 text-xs text-white/55 sm:flex-row sm:items-center sm:justify-between sm:px-8 lg:px-10">
          <p>© {new Date().getFullYear()} Desi Cooker. All rights reserved.</p>
          <p>Dine-in · Delivery · Pickup</p>
        </div>
      </div>
    </footer>
  );
}
