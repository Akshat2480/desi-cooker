import { menuCategories } from "@/data/menu";
import connectDB from "@/lib/mongodb";
import {
  ArrowRight,
  CheckCircle2,
  Clock3,
  Home,
  ReceiptText,
  Sprout,
  Store,
  Truck,
  Utensils,
} from "lucide-react";
import mongoose from "mongoose";
import type { Metadata } from "next";
import Image from "next/image";
import Link from "next/link";
import Order from "../../../models/Order";

export const metadata: Metadata = {
  title: "Order Confirmed | Desi Cooker",
  description: "Thank you for your order from Desi Cooker.",
  robots: { index: false, follow: false },
};

const allMenuItems = menuCategories.flatMap((category) => category.items);

export default async function ThankYouPage({
  searchParams,
}: {
  searchParams: Promise<{ orderId?: string }>;
}) {
  const { orderId = "" } = await searchParams;

  let order = null;
  if (mongoose.isValidObjectId(orderId)) {
    try {
      await connectDB();
      order = await Order.findById(orderId)
        .select("orderType items name total notes status")
        .lean();
    } catch {
      order = null;
    }
  }

  const OrderTypeIcon =
    order?.orderType === "pickup"
      ? Store
      : order?.orderType === "dine-in"
        ? Utensils
        : Truck;

  return (
    <main className="flex flex-1 items-center justify-center bg-background px-5 py-12 text-secondary-800 sm:px-8 sm:py-16 lg:px-10 lg:py-20">
      <section className="w-full max-w-xl rounded-3xl border border-secondary-100 bg-white p-6 shadow-xl shadow-secondary-900/5 sm:p-10">
        {/* Top Icon & Heading */}
        <div className="text-center">
          <span className="mx-auto inline-flex size-20 items-center justify-center rounded-full bg-secondary-50/80 ring-8 ring-secondary-50/50">
            <span
              className={`flex size-14 items-center justify-center rounded-full ring-1 ring-inset ${
                order
                  ? "bg-secondary-100 text-secondary-700 ring-secondary-200"
                  : "bg-primary-50 text-primary-600 ring-primary-200"
              }`}
            >
              {order ? (
                <CheckCircle2 aria-hidden="true" size={28} />
              ) : (
                <ReceiptText aria-hidden="true" size={26} />
              )}
            </span>
          </span>

          <div className="mt-6">
            <span className="inline-flex items-center gap-2 rounded-full border border-secondary-200 bg-secondary-50 px-3.5 py-1.5 text-[0.65rem] font-bold tracking-[0.14em] text-secondary-700 sm:text-xs">
              <Sprout aria-hidden="true" size={14} className="shrink-0" />
              {order ? "ORDER RECEIVED · PURE VEG" : "ORDER STATUS"}
            </span>
          </div>

          <h1 className="mt-4 font-oswald text-4xl font-bold tracking-tight text-secondary-900 sm:text-5xl">
            {order
              ? `Thank you, ${order.name.trim().split(/\s+/)[0]}!`
              : "Order details not found."}
          </h1>

          <p className="mx-auto mt-3 max-w-md text-sm leading-6 text-secondary-600 sm:text-base">
            {order
              ? "We’ve got your order in the kitchen and will prepare it fresh just like home."
              : "We couldn’t find details for this order link. If you just placed an order, give us a quick call and we’ll confirm it right away."}
          </p>
        </div>

        {order && (
          <div className="mt-8 space-y-5">
            {/* Reference & Status */}
            <div className="flex flex-col gap-3 rounded-2xl border border-secondary-200 bg-secondary-50/70 p-4 sm:flex-row sm:items-center sm:justify-between">
              <div className="min-w-0">
                <p className="text-[0.7rem] font-semibold uppercase tracking-[0.14em] text-secondary-500">
                  Order reference
                </p>
                <code className="mt-1 block break-all font-mono text-sm font-semibold text-secondary-900">
                  {order._id.toString()}
                </code>
              </div>

              <span className="inline-flex w-fit shrink-0 items-center gap-1.5 rounded-full bg-primary-50 px-3 py-1 text-xs font-semibold capitalize text-primary-700 ring-1 ring-inset ring-primary-200">
                <span
                  aria-hidden="true"
                  className="size-1.5 rounded-full bg-primary-600"
                />
                {order.status === "pending"
                  ? "Pending confirmation"
                  : (order.status ?? "Pending")}
              </span>
            </div>

            {/* Order Info Pills */}
            <div className="grid gap-3 sm:grid-cols-2">
              <div className="rounded-2xl border border-secondary-100 bg-background p-4">
                <p className="text-[0.7rem] font-semibold uppercase tracking-[0.12em] text-secondary-500">
                  Order type
                </p>
                <p className="mt-1.5 flex items-center gap-2 text-sm font-semibold capitalize text-secondary-900">
                  <OrderTypeIcon
                    aria-hidden="true"
                    size={16}
                    className="text-primary-600"
                  />
                  {order.orderType}
                </p>
              </div>

              <div className="rounded-2xl border border-secondary-100 bg-background p-4">
                <p className="text-[0.7rem] font-semibold uppercase tracking-[0.12em] text-secondary-500">
                  Payment
                </p>
                <p className="mt-1.5 text-sm font-semibold text-secondary-900">
                  Pay in person
                </p>
                <p className="mt-0.5 text-xs text-secondary-600">
                  Cash or UPI on handover
                </p>
              </div>
            </div>

            {/* Items List */}
            <div className="rounded-2xl border border-secondary-100 bg-background p-4 sm:p-5">
              <h2 className="font-oswald text-lg font-semibold tracking-tight text-secondary-900">
                Items ordered
              </h2>

              <ul className="mt-3 divide-y divide-secondary-200/70">
                {order.items.map((item: { id: string; quantity: number }) => {
                  const menuItem = allMenuItems.find((m) => m.id === item.id);
                  return (
                    <li
                      key={item.id}
                      className="flex items-center gap-3.5 py-3 text-sm"
                    >
                      {menuItem && (
                        <div className="relative size-12 shrink-0 overflow-hidden rounded-xl bg-white ring-1 ring-inset ring-secondary-900/5">
                          <Image
                            src={menuItem.image}
                            alt={menuItem.name}
                            fill
                            sizes="48px"
                            className="object-cover"
                          />
                        </div>
                      )}
                      <div className="min-w-0 flex-1">
                        <p className="truncate font-semibold text-secondary-900">
                          {menuItem?.name ?? item.id}
                        </p>
                        <p className="mt-0.5 text-xs tabular-nums text-secondary-500">
                          Qty {item.quantity}
                          {menuItem ? ` × ₹${menuItem.price}` : ""}
                        </p>
                      </div>
                      {menuItem && (
                        <p className="shrink-0 font-semibold tabular-nums text-secondary-900">
                          ₹{menuItem.price * item.quantity}
                        </p>
                      )}
                    </li>
                  );
                })}
              </ul>

              {order.notes && (
                <p className="mt-3 border-t border-secondary-200/70 pt-3 text-xs leading-5 text-secondary-600">
                  <span className="font-semibold text-secondary-800">
                    Note:
                  </span>{" "}
                  {order.notes}
                </p>
              )}

              <div className="mt-3 flex items-baseline justify-between gap-4 border-t border-secondary-200 pt-4">
                <span className="text-sm font-semibold text-secondary-900">
                  Total
                </span>
                <span className="font-oswald text-3xl font-bold leading-none tabular-nums tracking-tight text-secondary-900">
                  ₹{order.total}
                </span>
              </div>
            </div>
          </div>
        )}

        {/* Actions */}
        <div className="mt-8 flex flex-col gap-3 sm:flex-row sm:justify-center">
          <Link
            href="/menu"
            className="inline-flex min-h-12 items-center justify-center gap-2 rounded-full bg-primary-600 px-7 text-sm font-bold text-white shadow-lg shadow-primary-600/20 transition-all hover:-translate-y-0.5 hover:bg-primary-700 hover:shadow-xl focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-primary-600"
          >
            {order ? "Order more" : "Browse menu"}
            <ArrowRight aria-hidden="true" size={16} />
          </Link>

          <Link
            href="/"
            className="inline-flex min-h-12 items-center justify-center gap-2 rounded-full border border-secondary-200 bg-white px-7 text-sm font-semibold text-secondary-800 transition-colors hover:border-primary-300 hover:bg-primary-50 hover:text-primary-700 focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-primary-600"
          >
            <Home aria-hidden="true" size={16} />
            Back to home
          </Link>
        </div>

        {/* Footer Info */}
        <div className="mt-8 flex flex-col items-center justify-between gap-2 border-t border-secondary-100 pt-5 text-xs sm:flex-row">
          <p className="flex items-center gap-2 text-secondary-600">
            <Clock3 aria-hidden="true" size={15} className="text-primary-600" />
            Freshly prepared · Open 10 AM–8 PM
          </p>
          <a
            href="tel:+917696334223"
            className="font-semibold text-secondary-800 transition-colors hover:text-primary-700"
          >
            Need help? Call{" "}
            <span className="underline decoration-secondary-300 underline-offset-4">
              +91 76963 34223
            </span>
          </a>
        </div>
      </section>
    </main>
  );
}
