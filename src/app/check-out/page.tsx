"use client";

import CheckoutSummery from "@/components/CheckoutSummery";
import { useCart } from "@/context/cartContext";
import { createOrderAction } from "@/lib/actions";
import {
  ArrowLeft,
  CheckCircle2,
  CircleAlert,
  Sprout,
  Store,
  Truck,
  Utensils,
} from "lucide-react";
import Link from "next/link";
import { useRouter } from "next/navigation";
import { useActionState, useEffect, useRef, useState } from "react";

type OrderType = "delivery" | "pickup" | "dine-in";

const fieldClassName =
  "h-11 w-full rounded-xl border border-secondary-200 bg-white px-4 text-sm text-secondary-900 outline-none transition focus:border-primary-500 focus:ring-2 focus:ring-primary-100";

const orderTypes: { value: OrderType; label: string; icon: typeof Truck }[] = [
  { value: "delivery", label: "Delivery", icon: Truck },
  { value: "pickup", label: "Pickup", icon: Store },
  { value: "dine-in", label: "Dine-in", icon: Utensils },
];

export default function CheckoutPage() {
  const { items, clearCart } = useCart();
  const router = useRouter();
  const [orderType, setOrderType] = useState<OrderType>("delivery");
  const [state, formAction, pending] = useActionState(createOrderAction, {
    error: "",
    orderId: null,
  });

  useEffect(() => {
    if (!state.orderId) return;
    clearCart();
    router.replace(`/thank-you?orderId=${state.orderId}`);
  }, [state.orderId, router, clearCart]);

  return (
    <main className="flex-1 bg-background px-5 pb-12 text-secondary-900 sm:px-8 sm:pb-16 lg:px-10">
      <div className="mx-auto max-w-7xl">
        <div className="flex items-center justify-between gap-4 border-b border-secondary-200 py-4">
          <Link
            href="/menu"
            className="inline-flex min-h-11 items-center gap-2 rounded-full px-3 text-sm font-medium text-secondary-700 transition-colors hover:bg-white hover:text-primary-700 focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-primary-600"
          >
            <ArrowLeft aria-hidden="true" size={17} />
            Back to menu
          </Link>
          <span className="inline-flex items-center gap-2 rounded-full bg-primary-50 px-3 py-2 text-[0.65rem] font-bold tracking-wider text-secondary-700 sm:px-4 sm:text-xs">
            <Sprout aria-hidden="true" size={16} />
            <span>PURE VEGETARIAN · HOMEMADE</span>
          </span>
        </div>

        <header className="py-8 sm:py-10">
          <h1 className="font-oswald text-4xl font-bold tracking-tight sm:text-5xl">
            Checkout
          </h1>
          <p className="mt-2 max-w-xl text-sm leading-6 text-secondary-600 sm:text-base">
            Almost done. Add a few details and we’ll get cooking.
          </p>
        </header>

        <div className="checkout-layout grid items-start gap-6 lg:grid-cols-[minmax(0,1fr)_23.75rem] lg:gap-8">
          <form
            action={formAction}
            id="checkout-form"
            className="checkout-form flex flex-col gap-4"
          >
            {/* Error Handling */}
            {state.error && (
              <div
                role="alert"
                className="flex items-start gap-3 rounded-2xl border border-primary-200 bg-primary-50 px-4 py-3.5 text-primary-800 shadow-sm"
              >
                <CircleAlert
                  aria-hidden="true"
                  className="mt-0.5 shrink-0 text-primary-600"
                  size={19}
                />
                <div>
                  <p className="text-sm font-semibold">
                    Please check your order details
                  </p>
                  <p className="mt-1 text-sm leading-5 text-primary-700">
                    {state.error}
                  </p>
                </div>
              </div>
            )}

            {/* Order Type */}
            <section className="rounded-3xl border border-secondary-100 bg-white p-5 shadow-sm sm:p-6">
              <h2 className="font-oswald text-xl font-semibold sm:text-2xl">
                Order type
              </h2>
              <div className="mt-4 grid gap-3 sm:grid-cols-3">
                {orderTypes.map(({ value, label, icon: Icon }) => (
                  <label
                    key={value}
                    className="has-checked:border-primary-500 has-checked:bg-primary-50 has-checked:text-secondary-900 flex min-h-16 cursor-pointer items-center gap-3 rounded-2xl border border-secondary-200 bg-white px-4 py-3 text-secondary-700 transition-colors hover:bg-secondary-50"
                  >
                    <input
                      type="radio"
                      name="orderType"
                      value={value}
                      checked={orderType === value}
                      onChange={() => setOrderType(value)}
                      className="size-4 accent-primary-600"
                    />
                    <Icon aria-hidden="true" size={19} />
                    <span className="text-sm font-semibold">{label}</span>
                  </label>
                ))}
                <input
                  type="hidden"
                  name="items"
                  readOnly
                  value={JSON.stringify(
                    items.map(({ id, quantity }) => ({ id, quantity })),
                  )}
                />
              </div>
            </section>

            {/* Customer Details */}
            <section className="rounded-3xl border border-secondary-100 bg-white p-5 shadow-sm sm:p-6">
              <h2 className="font-oswald text-xl font-semibold sm:text-2xl">
                Your details
              </h2>
              <div className="mt-4 grid gap-4 sm:grid-cols-2">
                <label className="text-sm font-medium text-secondary-800">
                  Full name
                  <input
                    type="text"
                    name="name"
                    autoComplete="name"
                    required
                    className={`${fieldClassName} mt-2`}
                    placeholder="Your name"
                  />
                </label>

                <label className="text-sm font-medium text-secondary-800">
                  Phone number
                  <span className="mt-2 flex h-11 items-center overflow-hidden rounded-xl border border-secondary-200 bg-white focus-within:border-primary-500 focus-within:ring-2 focus-within:ring-primary-100">
                    <span className="border-r border-secondary-200 px-3 text-sm text-secondary-500">
                      +91
                    </span>
                    <input
                      type="tel"
                      name="phone"
                      autoComplete="tel-national"
                      inputMode="numeric"
                      pattern="[6-9][0-9]{9}"
                      maxLength={10}
                      required
                      className="h-full min-w-0 flex-1 px-3 text-sm text-secondary-900 outline-none"
                      placeholder="10-digit mobile number"
                    />
                  </span>
                </label>
              </div>
            </section>

            {/* Order Type Details */}
            {orderType === "delivery" && (
              <section className="rounded-3xl border border-secondary-100 bg-white p-5 shadow-sm sm:p-6">
                <h2 className="font-oswald text-xl font-semibold sm:text-2xl">
                  Delivery details
                </h2>
                <div className="mt-4 grid gap-4">
                  <label className="text-sm font-medium text-secondary-800">
                    Full address
                    <input
                      type="text"
                      name="address"
                      autoComplete="street-address"
                      required
                      className={`${fieldClassName} mt-2`}
                      placeholder="House number, street, area"
                    />
                  </label>
                  <label className="text-sm font-medium text-secondary-800">
                    Landmark or directions
                    <span className="font-normal text-secondary-500">
                      (optional)
                    </span>
                    <input
                      type="text"
                      name="landmark"
                      className={`${fieldClassName} mt-2`}
                      placeholder="Nearby landmark"
                    />
                  </label>
                  <p className="text-xs leading-5 text-secondary-600">
                    Delivery availability depends on your location. Call +91
                    76963 34223 if you’re unsure.
                  </p>
                </div>
              </section>
            )}

            {orderType === "pickup" && (
              <section className="rounded-3xl border border-secondary-100 bg-white p-5 shadow-sm sm:p-6">
                <h2 className="font-oswald text-xl font-semibold sm:text-2xl">
                  Pickup details
                </h2>
                <label className="mt-4 block text-sm font-medium text-secondary-800">
                  Preferred pickup time
                  <input
                    type="time"
                    name="pickupTime"
                    min="10:00"
                    max="20:00"
                    defaultValue="18:00"
                    className={`${fieldClassName} mt-2`}
                  />
                </label>
              </section>
            )}

            {orderType === "dine-in" && (
              <section className="rounded-3xl border border-secondary-100 bg-white p-5 shadow-sm sm:p-6">
                <h2 className="font-oswald text-xl font-semibold sm:text-2xl">
                  Dine-in details
                </h2>
                <div className="mt-4 grid gap-4 sm:grid-cols-2">
                  <label className="text-sm font-medium text-secondary-800">
                    Number of guests
                    <input
                      type="number"
                      name="guests"
                      min="1"
                      defaultValue="2"
                      className={`${fieldClassName} mt-2`}
                    />
                  </label>
                  <label className="text-sm font-medium text-secondary-800">
                    Arrival time
                    <input
                      type="time"
                      name="arrivalTime"
                      defaultValue="18:00"
                      min="10:00"
                      max="20:00"
                      className={`${fieldClassName} mt-2`}
                    />
                  </label>
                </div>
              </section>
            )}

            {/* Cooking notes */}
            <section className="rounded-3xl border border-secondary-100 bg-white p-5 shadow-sm sm:p-6">
              <h2 className="font-oswald text-xl font-semibold sm:text-2xl">
                Cooking notes
              </h2>
              <label className="mt-4 block text-sm font-medium text-secondary-800">
                Notes{" "}
                <span className="font-normal text-secondary-500">
                  (optional)
                </span>
                <textarea
                  name="notes"
                  rows={3}
                  className="mt-2 w-full resize-y rounded-xl border border-secondary-200 bg-white px-4 py-3 text-sm text-secondary-900 outline-none transition focus:border-primary-500 focus:ring-2 focus:ring-primary-100"
                  placeholder="Less spicy, no onion, extra chutney…"
                />
              </label>
            </section>

            {/* Payments */}
            <section className="rounded-3xl border border-secondary-100 bg-white p-5 shadow-sm sm:p-6">
              <h2 className="font-oswald text-xl font-semibold sm:text-2xl">
                Payment
              </h2>
              <label className="mt-4 flex cursor-pointer items-center gap-3 rounded-2xl border border-primary-500 bg-primary-50 p-4">
                <input
                  type="radio"
                  name="paymentType"
                  value="pay-in-person"
                  defaultChecked
                  className="size-4 accent-primary-600"
                />
                <span>
                  <span className="block text-sm font-semibold text-secondary-900">
                    Pay in person
                  </span>
                  <span className="mt-1 block text-xs leading-5 text-secondary-600">
                    Cash or UPI when you receive your order.
                  </span>
                </span>
              </label>
              <p className="mt-3 text-xs text-secondary-500">
                Online payment isn’t available yet.
              </p>
            </section>
          </form>

          <CheckoutSummery orderType={orderType} pending={pending} />
        </div>
      </div>
    </main>
  );
}
