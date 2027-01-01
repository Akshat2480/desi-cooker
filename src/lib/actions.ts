"use server";

import { menuCategories } from "@/data/menu";
import Order from "../../models/Order";
import { orderSchema } from "./orderSchema";
import connectDB from "./mongodb";

function getText(formData: FormData, fieldName: string): string {
  const value = formData.get(fieldName);
  return typeof value === "string" ? value.trim() : "";
}

export async function createOrderAction(formData: FormData) {
  const itemsField = formData.get("items");

  if (typeof itemsField !== "string") {
    throw new Error("Your cart data is missing. Please review your cart.");
  }

  let items: unknown;

  try {
    items = JSON.parse(itemsField);
  } catch {
    throw new Error("Your cart data is invalid. Please review your cart.");
  }

  const orderType = getText(formData, "orderType");

  const submittedOrder = {
    orderType,
    items,
    name: getText(formData, "name"),
    phone: getText(formData, "phone"),
    notes: getText(formData, "notes"),
    paymentType: getText(formData, "paymentType"),
    ...(orderType === "delivery"
      ? {
          address: getText(formData, "address"),
          landmark: getText(formData, "landmark"),
        }
      : {}),
    ...(orderType === "pickup"
      ? { pickupTime: getText(formData, "pickupTime") }
      : {}),
    ...(orderType === "dine-in"
      ? {
          guests: Number(getText(formData, "guests")),
          arrivalTime: getText(formData, "arrivalTime"),
        }
      : {}),
  };

  const validation = orderSchema.safeParse(submittedOrder);

  if (!validation.success) {
    throw new Error(
      validation.error.issues[0]?.message ?? "Invalid order details.",
    );
  }

  const order = validation.data;

  const menuItems = menuCategories.flatMap((category) => category.items);
  let total = 0;

  for (const item of order.items) {
    const menuItem = menuItems.find((menuItem) => menuItem.id === item.id);

    if (!menuItem) {
      throw new Error(`Menu item "${item.id}" was not found.`);
    }

    if (!menuItem.availability) {
      throw new Error(`${menuItem.name} is currently unavailable.`);
    }

    total += menuItem.price * item.quantity;
  }

  await connectDB();
  await Order.create({ ...order, total });
}
