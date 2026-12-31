"use client";

import Image from "next/image";
import type { MenuCategory, MenuItem } from "@/types/menu";
import { useCart } from "@/context/cartContext";

type MenuListProps = {
  activeCategory: MenuCategory;
};

type MenuItemProps = {
  item: MenuItem;
};

function QuantitySelector({ item }: MenuItemProps) {
  const { items, addItem, updateQuantity } = useCart();
  const quantity = items.find((i) => i.id === item.id)?.quantity ?? 0;

  if (!item.availability) {
    return (
      <button
        type="button"
        disabled
        className="inline-flex h-9 min-w-24 items-center justify-center rounded-full bg-secondary-200 px-4 text-xs font-semibold text-secondary-500 disabled:cursor-not-allowed"
      >
        Sold out
      </button>
    );
  }

  if (quantity === 0)
    return (
      <button
        type="button"
        className="inline-flex h-9 min-w-24 items-center justify-center rounded-full bg-secondary-800 px-4 text-xs font-semibold text-white shadow-sm transition-colors hover:bg-primary-600 focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-primary-600"
        onClick={() => addItem(item)}
      >
        Add to cart
      </button>
    );

  return (
    <div
      role="group"
      aria-label={`Quantity for ${item.name}`}
      className="inline-flex h-10 items-center gap-1 rounded-full bg-primary-600 p-1 text-white shadow-sm"
    >
      <button
        type="button"
        aria-label={`Remove one ${item.name}`}
        className="flex size-8 cursor-pointer items-center justify-center rounded-full transition-colors hover:bg-primary-700 focus-visible:outline-2 focus-visible:outline-offset-1 focus-visible:outline-white"
        onClick={() => {
          updateQuantity(item.id, quantity - 1);
        }}
      >
        −
      </button>

      <span
        aria-live="polite"
        className="inline-flex min-w-14 items-baseline justify-center gap-1 whitespace-nowrap px-1.5 text-center"
      >
        <span className="text-sm font-bold tabular-nums">{quantity}</span>
        <span className="text-xs font-medium text-white/90">in cart</span>
      </span>

      <button
        type="button"
        aria-label={`Add one ${item.name}`}
        className="flex size-8 cursor-pointer items-center justify-center rounded-full transition-colors hover:bg-primary-700 focus-visible:outline-2 focus-visible:outline-offset-1 focus-visible:outline-white"
        onClick={() => {
          updateQuantity(item.id, quantity + 1);
        }}
      >
        +
      </button>
    </div>
  );
}

function MenuListItem({ item }: MenuItemProps) {
  const isFeatured = item.id === "special-thali";

  return (
    <li
      className={`group/card relative flex h-full flex-col gap-4 overflow-hidden rounded-3xl border p-3 transition duration-300 sm:flex-row sm:gap-5 sm:p-4 ${
        item.availability
          ? isFeatured
            ? "border-primary-200 bg-primary-50/60 shadow-md ring-1 ring-primary-100 hover:-translate-y-1 hover:shadow-xl hover:shadow-primary-900/10"
            : "border-secondary-100 bg-white shadow-sm hover:-translate-y-1 hover:border-primary-600/20 hover:shadow-xl hover:shadow-secondary-900/10"
          : "border-secondary-100 bg-secondary-50/50"
      } ${isFeatured ? "lg:col-span-2" : ""}`}
    >
      <div className="relative aspect-video w-full shrink-0 overflow-hidden rounded-2xl bg-secondary-50 ring-1 ring-inset ring-secondary-900/5 sm:aspect-square sm:w-36 lg:w-32 xl:w-40">
        <Image
          src={item.image}
          alt={item.description}
          fill
          sizes="(max-width: 639px) 100vw, (max-width: 1023px) 144px, (max-width: 1279px) 128px, 160px"
          className={`object-cover transition-transform duration-500 ${
            item.availability
              ? "group-hover/card:scale-105"
              : "opacity-60 grayscale"
          }`}
        />

        {!item.availability && (
          <span className="absolute left-2 top-2 inline-flex items-center rounded-full bg-white/95 px-2.5 py-1 text-xs font-semibold text-secondary-600 shadow-sm ring-1 ring-inset ring-secondary-200">
            Unavailable
          </span>
        )}
      </div>

      <div className="flex min-w-0 flex-1 flex-col px-1 pb-1 sm:px-0 sm:py-1 sm:pr-1">
        <div className="flex items-start justify-between gap-2">
          <div className="flex flex-wrap items-center gap-2">
            <h3 className="font-oswald text-xl font-semibold leading-tight tracking-tight text-secondary-900 sm:text-2xl">
              {item.name}
            </h3>
            {isFeatured && (
              <span className="inline-flex items-center rounded-full bg-primary-600 px-2.5 py-1 text-[0.65rem] font-bold uppercase tracking-wide text-white">
                Complete meal
              </span>
            )}
          </div>

          {item.availability && (
            <span className="mt-1 inline-flex shrink-0 items-center gap-1.5 text-xs font-medium text-secondary-600">
              <span
                className="size-1.5 rounded-full bg-secondary-500"
                aria-hidden="true"
              />
              <span className="hidden sm:inline">Available</span>
            </span>
          )}
        </div>

        <p className="mt-1 line-clamp-2 text-sm leading-6 text-secondary-600">
          {item.description}
        </p>

        {item.note && (
          <span className="mt-2 inline-flex w-fit items-center rounded-md bg-primary-50 px-2 py-1 text-xs font-medium text-primary-700 ring-1 ring-inset ring-primary-700/10">
            {item.note}
          </span>
        )}

        <div className="mt-auto flex flex-wrap items-center justify-between gap-x-3 gap-y-2 pt-4">
          <p
            className={`font-oswald text-2xl font-bold leading-none tabular-nums tracking-tight ${
              item.availability ? "text-secondary-900" : "text-secondary-500"
            }`}
          >
            ₹{item.price}
          </p>
          <QuantitySelector item={item} />
        </div>
      </div>
    </li>
  );
}

export default function MenuList({ activeCategory }: MenuListProps) {
  if (activeCategory.items.length === 0) {
    return (
      <div className="rounded-3xl border border-dashed border-secondary-200 bg-secondary-50/50 px-6 py-16 text-center">
        <p className="font-oswald text-xl font-semibold text-secondary-900">
          Nothing here just yet
        </p>
        <p className="mt-2 text-sm text-secondary-500">
          Check back soon or browse another menu category.
        </p>
      </div>
    );
  }

  return (
    <ul className="grid grid-cols-1 gap-5 lg:grid-cols-2 lg:gap-6">
      {activeCategory.items.map((item) => (
        <MenuListItem key={item.id} item={item} />
      ))}
    </ul>
  );
}
