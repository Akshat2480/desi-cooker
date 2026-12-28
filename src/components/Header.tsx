import Logo from "./Logo";
import Navigation from "./Navigation";

export default function Header() {
  return (
    <header className="z-20 flex min-h-16 shrink-0 items-center border-b border-secondary-200 bg-background px-5 sm:min-h-20 sm:px-8 lg:px-10">
      <div className="mx-auto flex w-full max-w-7xl items-center justify-between gap-3">
        <Logo />
        <Navigation />
      </div>
    </header>
  );
}
