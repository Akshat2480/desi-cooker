"use client";

import { useCart } from "@/context/cartContext";
import { ArrowRight, Minus, Plus, ShoppingBag, Trash2, X } from "lucide-react";
import Image from "next/image";
import Link from "next/link";
import { useEffect, useRef } from "react";

export default function CartDrawer() {
  const {
    items,
    itemCount,
    subtotal,
    isDrawerOpen,
    closeDrawer,
    updateQuantity,
    clearCart,
  } = useCart();

  const closeButtonRef = useRef<HTMLButtonElement>(null);
  const previousFocusRef = useRef<HTMLElement | null>(null);

  useEffect(() => {
    if (!isDrawerOpen) return;

    previousFocusRef.current = document.activeElement as HTMLElement | null;
    const originalOverflow = document.body.style.overflow;
    document.body.style.overflow = "hidden";
    closeButtonRef.current?.focus();

    const handleKeyDown = (event: KeyboardEvent) => {
      if (event.key === "Escape") {
        closeDrawer();
      }
    };

    window.addEventListener("keydown", handleKeyDown);

    return () => {
      document.body.style.overflow = originalOverflow;
      window.removeEventListener("keydown", handleKeyDown);
      previousFocusRef.current?.focus();
    };
  }, [isDrawerOpen, closeDrawer]);

  return (
    <div
      className={`fixed inset-0 z-50 transition-[visibility] duration-300 ${
        isDrawerOpen ? "visible" : "invisible"
      }`}
      aria-hidden={!isDrawerOpen}
    >
      {/* Backdrop */}
      <div
        className={`absolute inset-0 bg-secondary-950/45 backdrop-blur-[2px] transition-opacity duration-300 ${
          isDrawerOpen ? "opacity-100" : "opacity-0"
        }`}
        onClick={closeDrawer}
      />

      {/* Drawer panel */}
      <aside
        role="dialog"
        aria-modal="true"
        aria-labelledby="cart-drawer-title"
        className={`absolute inset-y-0 right-0 flex h-dvh w-full max-w-md flex-col bg-white shadow-2xl transition-transform duration-300 ease-out ${
          isDrawerOpen ? "translate-x-0" : "translate-x-full"
        }`}
      >
        {/* Header */}
        <div className="flex items-center justify-between gap-3 border-b border-secondary-100 px-5 py-4 sm:px-6 sm:py-5">
          <div className="flex items-baseline gap-2.5">
            <h2
              id="cart-drawer-title"
              className="font-oswald text-2xl font-bold tracking-tight text-secondary-900"
            >
              Your Cart
            </h2>
            {itemCount > 0 && (
              <span className="text-xs font-medium tabular-nums text-secondary-500">
                {itemCount} {itemCount === 1 ? "item" : "items"}
              </span>
            )}
          </div>

          <button
            ref={closeButtonRef}
            type="button"
            onClick={closeDrawer}
            aria-label="Close cart"
            className="inline-flex size-10 shrink-0 cursor-pointer items-center justify-center rounded-full text-secondary-600 transition-colors hover:bg-secondary-50 hover:text-secondary-900 focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-primary-600"
          >
            <X aria-hidden="true" size={20} />
          </button>
        </div>

        {/* Body */}
        {itemCount === 0 ? (
          <div className="flex flex-1 flex-col items-center justify-center px-6 py-12 text-center">
            <span className="flex size-14 items-center justify-center rounded-full bg-secondary-50 text-secondary-500">
              <ShoppingBag aria-hidden="true" size={24} />
            </span>
            <p className="mt-4 font-oswald text-xl font-semibold text-secondary-900">
              Your cart is empty
            </p>
            <p className="mt-1.5 max-w-xs text-sm leading-6 text-secondary-500">
              Add your favourite homemade vegetarian dishes to get started.
            </p>
            <Link
              href="/menu"
              onClick={closeDrawer}
              className="mt-6 inline-flex min-h-11 items-center justify-center gap-2 rounded-full bg-secondary-800 px-6 text-sm font-semibold text-white transition-colors hover:bg-primary-600 focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-primary-600"
            >
              Browse menu
              <ArrowRight aria-hidden="true" size={16} />
            </Link>
          </div>
        ) : (
          <>
            <ul className="flex-1 divide-y divide-secondary-100 overflow-y-auto px-5 sm:px-6">
              {items.map((item) => (
                <li key={item.id} className="flex items-center gap-3.5 py-4">
                  <div className="relative size-16 shrink-0 overflow-hidden rounded-xl bg-secondary-50 ring-1 ring-inset ring-secondary-900/5">
                    <Image
                      src={item.image}
                      alt={item.name}
                      fill
                      sizes="64px"
                      className="object-cover"
                    />
                  </div>

                  <div className="min-w-0 flex-1">
                    <p className="truncate text-sm font-semibold text-secondary-900">
                      {item.name}
                    </p>
                    <p className="mt-0.5 text-xs tabular-nums text-secondary-500">
                      ₹{item.price} each
                    </p>

                    <div className="mt-2 flex items-center justify-between gap-3">
                      <div
                        role="group"
                        aria-label={`Quantity for ${item.name}`}
                        className="inline-flex h-8 shrink-0 items-center gap-0.5 rounded-full bg-secondary-50 p-0.5 ring-1 ring-inset ring-secondary-200"
                      >
                        <button
                          type="button"
                          aria-label={`Remove one ${item.name}`}
                          className="inline-flex size-7 cursor-pointer items-center justify-center rounded-full text-secondary-700 transition-colors hover:bg-white hover:text-secondary-900 focus-visible:outline-2 focus-visible:outline-offset-1 focus-visible:outline-primary-600"
                          onClick={() =>
                            updateQuantity(item.id, item.quantity - 1)
                          }
                        >
                          <Minus aria-hidden="true" size={13} />
                        </button>

                        <span className="min-w-6 text-center text-xs font-bold tabular-nums text-secondary-900">
                          {item.quantity}
                        </span>

                        <button
                          type="button"
                          aria-label={`Add one ${item.name}`}
                          className="inline-flex size-7 cursor-pointer items-center justify-center rounded-full text-secondary-700 transition-colors hover:bg-white hover:text-secondary-900 focus-visible:outline-2 focus-visible:outline-offset-1 focus-visible:outline-primary-600"
                          onClick={() =>
                            updateQuantity(item.id, item.quantity + 1)
                          }
                        >
                          <Plus aria-hidden="true" size={13} />
                        </button>
                      </div>

                      <p className="text-sm font-semibold tabular-nums text-secondary-900">
                        ₹{item.price * item.quantity}
                      </p>
                    </div>
                  </div>
                </li>
              ))}
            </ul>

            {/* Footer */}
            <div className="border-t border-secondary-100 bg-background px-5 py-4 sm:px-6 sm:py-5">
              <div className="flex items-baseline justify-between">
                <span className="text-sm font-medium text-secondary-600">
                  Subtotal
                </span>
                <span className="font-oswald text-2xl font-bold leading-none tabular-nums tracking-tight text-secondary-900">
                  ₹{subtotal}
                </span>
              </div>

              <p className="mt-1.5 text-xs text-secondary-500">
                Choose dine-in, delivery, or pickup at checkout.
              </p>

              <Link
                href="/check-out"
                onClick={closeDrawer}
                className="mt-4 inline-flex h-12 w-full items-center justify-center gap-2 rounded-full bg-primary-600 px-6 text-sm font-bold text-white shadow-sm transition-colors hover:bg-primary-700 focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-primary-600"
              >
                Proceed to checkout
                <ArrowRight aria-hidden="true" size={17} />
              </Link>

              <button
                type="button"
                onClick={clearCart}
                className="mt-2 inline-flex h-9 w-full cursor-pointer items-center justify-center gap-1.5 rounded-full px-4 text-xs font-semibold text-secondary-500 transition-colors hover:bg-primary-50 hover:text-primary-700 focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-primary-700"
              >
                <Trash2 aria-hidden="true" size={14} />
                Clear cart
              </button>
            </div>
          </>
        )}
      </aside>
    </div>
  );
}
