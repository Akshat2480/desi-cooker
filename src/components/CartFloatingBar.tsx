"use client";

import { useCart } from "@/context/cartContext";
import { ArrowRight, ShoppingBag } from "lucide-react";

export default function CartFloatingBar() {
  const { itemCount, subtotal, isDrawerOpen, openDrawer } = useCart();
  const isVisible = itemCount > 0 && !isDrawerOpen;

  return (
    <div
      className={`pointer-events-none fixed inset-x-0 bottom-0 z-30 flex justify-center px-4 pb-4 transition-all duration-300 ease-out sm:px-6 sm:pb-6 ${
        isVisible ? "translate-y-0 opacity-100" : "translate-y-6 opacity-0"
      }`}
      aria-hidden={!isVisible}
    >
      <button
        type="button"
        onClick={openDrawer}
        tabIndex={isVisible ? 0 : -1}
        className={`flex w-full max-w-md cursor-pointer items-center justify-between gap-3 rounded-2xl bg-secondary-800 px-4 py-3 text-white shadow-xl shadow-secondary-950/25 ring-1 ring-white/10 transition-colors hover:bg-secondary-900 focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-primary-600 sm:px-5 ${
          isVisible ? "pointer-events-auto" : "pointer-events-none"
        }`}
      >
        <div className="flex min-w-0 items-center gap-3">
          <span className="flex size-9 shrink-0 items-center justify-center rounded-xl bg-white/10 text-white">
            <ShoppingBag aria-hidden="true" size={18} />
          </span>
          <div className="min-w-0 text-left">
            <p className="text-xs font-medium tabular-nums text-white/75">
              {itemCount} {itemCount === 1 ? "item" : "items"}
            </p>
            <p className="font-oswald text-lg font-bold leading-tight tabular-nums tracking-tight">
              ₹{subtotal}
            </p>
          </div>
        </div>

        <span className="inline-flex shrink-0 items-center gap-1.5 rounded-full bg-primary-600 px-4 py-2 text-xs font-bold tracking-wide text-white sm:text-sm">
          View cart
          <ArrowRight aria-hidden="true" size={15} />
        </span>
      </button>
    </div>
  );
}
