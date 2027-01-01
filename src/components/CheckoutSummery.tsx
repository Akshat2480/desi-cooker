"use client";

import { useCart } from "@/context/cartContext";
import { ArrowRight, Clock3, Loader2 } from "lucide-react";
import Image from "next/image";
import Link from "next/link";

type CheckoutSummeryProps = {
  orderType: "delivery" | "pickup" | "dine-in";
  pending: boolean;
};

export default function CheckoutSummery({
  orderType,
  pending,
}: CheckoutSummeryProps) {
  const { items, subtotal } = useCart();

  return (
    <aside className="self-start rounded-3xl border border-secondary-100 bg-white p-5 shadow-sm lg:sticky lg:top-6 sm:p-6">
      <div className="flex items-center justify-between gap-4">
        <h2 className="font-oswald text-2xl font-bold tracking-tight">
          Order Summary
        </h2>
        <Link
          href="/menu"
          className="inline-flex shrink-0 items-center justify-center rounded-full border border-secondary-200 bg-white px-3.5 py-1.5 text-xs font-semibold text-secondary-800 transition-colors hover:border-primary-300 hover:bg-primary-50 hover:text-primary-700 focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-primary-600"
        >
          Edit cart
        </Link>
      </div>

      {items.length === 0 ? (
        <div className="mt-5 rounded-2xl border border-dashed border-secondary-200 bg-secondary-50 px-4 py-6 text-center">
          <p className="text-sm font-medium text-secondary-700">
            Your cart is empty.
          </p>
          <Link
            href="/menu"
            className="mt-3 inline-flex items-center gap-1 text-sm font-semibold text-primary-700"
          >
            Browse the menu <ArrowRight aria-hidden="true" size={15} />
          </Link>
        </div>
      ) : (
        <ul className="mt-4 divide-y divide-secondary-100">
          {items.map((item) => (
            <li key={item.id} className="flex items-center gap-3 py-4">
              <div className="relative size-14 shrink-0 overflow-hidden rounded-xl bg-secondary-50">
                <Image
                  src={item.image}
                  alt={item.name}
                  fill
                  sizes="56px"
                  className="object-cover"
                />
              </div>
              <div className="min-w-0 flex-1">
                <p className="truncate text-sm font-semibold text-secondary-900">
                  {item.name}
                </p>
                <p className="mt-1 text-xs tabular-nums text-secondary-500">
                  {item.quantity} × ₹{item.price}
                </p>
              </div>
              <p className="shrink-0 text-sm font-semibold tabular-nums text-secondary-900">
                ₹{item.quantity * item.price}
              </p>
            </li>
          ))}
        </ul>
      )}

      <div className="mt-2 space-y-3 border-t border-secondary-100 pt-4 text-sm">
        <div className="flex justify-between gap-4 text-secondary-600">
          <span>Subtotal</span>
          <span className="font-semibold tabular-nums text-secondary-900">
            ₹{subtotal}
          </span>
        </div>
        {orderType === "delivery" && (
          <div className="flex justify-between gap-4 text-secondary-600">
            <span>Delivery fee</span>
            <span className="text-right text-xs text-secondary-500">Free</span>
          </div>
        )}
        <div className="flex items-baseline justify-between gap-4 border-t border-secondary-100 pt-4">
          <span className="font-semibold text-secondary-900">Total</span>
          <span className="font-oswald text-3xl font-bold tabular-nums text-secondary-900">
            ₹{subtotal}
          </span>
        </div>
      </div>

      <button
        type="submit"
        form="checkout-form"
        disabled={items.length === 0 || pending}
        aria-busy={pending}
        className={`mt-5 inline-flex h-12 w-full items-center justify-center gap-2 rounded-full px-5 text-sm font-bold text-white shadow-sm transition-colors focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-primary-600 disabled:cursor-not-allowed ${
          pending
            ? "bg-primary-600/80 text-white"
            : "bg-primary-600 hover:bg-primary-700 disabled:bg-secondary-200 disabled:text-secondary-500"
        }`}
      >
        {pending ? (
          <>
            <Loader2 aria-hidden="true" size={16} className="animate-spin" />
            Placing order...
          </>
        ) : (
          `Place order · ₹${subtotal}`
        )}
      </button>

      <div className="mt-5 border-t border-secondary-100 pt-4">
        <p className="flex items-center gap-2 text-xs text-secondary-600">
          <Clock3 aria-hidden="true" size={15} />
          Freshly prepared · Open 10 AM–8 PM
        </p>
        <a
          href="tel:+917696334223"
          className="mt-2 inline-block text-xs font-semibold text-secondary-800 underline decoration-secondary-300 underline-offset-4 hover:text-primary-700"
        >
          Need help? Call +91 76963 34223
        </a>
      </div>
    </aside>
  );
}
