"use client";

import { useCart } from "@/context/cartContext";
import { ArrowRight, Minus, Plus, ShoppingBag, Trash2 } from "lucide-react";
import Link from "next/link";

export default function MenuCart() {
  const { items, itemCount, subtotal, updateQuantity, clearCart } = useCart();

  return (
    <aside
      id="cart"
      aria-label="Your cart"
      className="self-start rounded-3xl border border-secondary-100 bg-white p-5 shadow-sm sm:p-6 md:sticky md:top-6"
    >
      <div className="flex items-center justify-between gap-3 border-b border-secondary-100 pb-4">
        <div className="flex items-center gap-2.5">
          <span className="inline-flex size-9 items-center justify-center rounded-xl bg-primary-50 text-primary-700 ring-1 ring-inset ring-primary-700/10">
            <ShoppingBag aria-hidden="true" size={18} />
          </span>
          <h2 className="font-oswald text-xl font-semibold tracking-tight text-secondary-900 sm:text-2xl">
            Your Cart
          </h2>
        </div>

        <span
          className={`inline-flex shrink-0 items-center gap-1.5 whitespace-nowrap rounded-full px-3 py-1 text-xs font-semibold tabular-nums ring-1 ring-inset ${
            itemCount === 0
              ? "bg-secondary-50 text-secondary-500 ring-secondary-200"
              : "bg-primary-50 text-primary-700 ring-primary-700/10"
          }`}
        >
          {itemCount > 0 && (
            <span className="relative flex size-1.5" aria-hidden="true">
              <span className="absolute inline-flex size-full rounded-full bg-primary-600/60" />
              <span className="relative inline-flex size-1.5 rounded-full bg-primary-600" />
            </span>
          )}
          {itemCount === 0 ? "Empty" : `${itemCount} in cart`}
        </span>
      </div>

      {itemCount === 0 ? (
        <div className="mt-5 rounded-2xl border border-dashed border-secondary-200 bg-secondary-50/50 px-4 py-8 text-center">
          <ShoppingBag
            aria-hidden="true"
            size={24}
            className="mx-auto text-secondary-500/70"
          />
          <p className="mt-2.5 font-oswald text-base font-semibold text-secondary-900">
            Your cart is empty
          </p>
          <p className="mt-1 text-xs leading-5 text-secondary-500">
            Add items from the menu to get started.
          </p>
        </div>
      ) : (
        <>
          <ul className="max-h-72 divide-y divide-secondary-100 overflow-y-auto pr-1">
            {items.map((item) => (
              <li
                key={item.id}
                className="flex items-center justify-between gap-3 py-3.5"
              >
                <div className="min-w-0 flex-1">
                  <p className="truncate text-sm font-semibold text-secondary-900">
                    {item.name}
                  </p>
                  <p className="mt-0.5 text-xs tabular-nums text-secondary-500">
                    ₹{item.price} each
                  </p>
                </div>

                <div
                  role="group"
                  aria-label={`Quantity for ${item.name}`}
                  className="inline-flex h-8 shrink-0 items-center gap-0.5 rounded-full bg-secondary-50 p-0.5 ring-1 ring-inset ring-secondary-200"
                >
                  <button
                    type="button"
                    aria-label={`Remove one ${item.name}`}
                    className="inline-flex size-7 cursor-pointer items-center justify-center rounded-full text-secondary-700 transition-colors hover:bg-white hover:text-secondary-900 focus-visible:outline-2 focus-visible:outline-offset-1 focus-visible:outline-primary-600"
                    onClick={() => {
                      updateQuantity(item.id, item.quantity - 1);
                    }}
                  >
                    <Minus aria-hidden="true" size={13} />
                  </button>

                  <span className="min-w-5 text-center text-xs font-bold tabular-nums text-secondary-900">
                    {item.quantity}
                  </span>

                  <button
                    type="button"
                    aria-label={`Add one ${item.name}`}
                    className="inline-flex size-7 cursor-pointer items-center justify-center rounded-full text-secondary-700 transition-colors hover:bg-white hover:text-secondary-900 focus-visible:outline-2 focus-visible:outline-offset-1 focus-visible:outline-primary-600"
                    onClick={() => {
                      updateQuantity(item.id, item.quantity + 1);
                    }}
                  >
                    <Plus aria-hidden="true" size={13} />
                  </button>
                </div>
              </li>
            ))}
          </ul>

          <div className="flex items-baseline justify-between border-t border-secondary-100 pt-4">
            <span className="text-sm font-medium text-secondary-600">
              Subtotal
            </span>
            <span className="font-oswald text-2xl font-bold leading-none tabular-nums tracking-tight text-secondary-900">
              ₹{subtotal}
            </span>
          </div>

          <div className="mt-4 flex flex-col gap-2">
            <Link
              href="/cart"
              className="inline-flex h-11 w-full items-center justify-center gap-2 rounded-full bg-secondary-800 px-5 text-sm font-semibold text-white shadow-sm transition-colors hover:bg-primary-600 focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-primary-600"
            >
              View cart
              <ArrowRight aria-hidden="true" size={16} />
            </Link>

            <button
              type="button"
              className="inline-flex h-9 w-full cursor-pointer items-center justify-center gap-1.5 rounded-full px-4 text-xs font-semibold text-secondary-500 transition-colors hover:bg-red-50 hover:text-red-800 focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-red-800"
              onClick={clearCart}
            >
              <Trash2 aria-hidden="true" size={14} />
              Clear cart
            </button>
          </div>
        </>
      )}

      <p className="mt-4 border-t border-secondary-100 pt-4 text-xs leading-5 text-secondary-500">
        Choose dine-in, delivery, or pickup at checkout.
      </p>
    </aside>
  );
}
