import Image from "next/image";
import Link from "next/link";

export default function Logo() {
  return (
    <Link
      href="/"
      aria-label="Desi Cooker home"
      className="flex min-w-0 items-center gap-2 font-oswald text-lg font-bold tracking-wide text-secondary-900 sm:text-2xl"
    >
      <span className="relative size-10 shrink-0 sm:size-12">
        <Image src="/logo.png" fill alt="" sizes="48px" className="object-contain" />
      </span>
      <span className="whitespace-nowrap">
        DESI COOKER<span className="text-primary-600">.</span>
      </span>
    </Link>
  );
}
