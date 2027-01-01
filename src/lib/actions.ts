"use server";

import { menuCategories } from "@/data/menu";
import Order from "../../models/Order";
import { orderSchema } from "./orderSchema";
import connectDB from "./mongodb";

function getText(formData: FormData, fieldName: string): string {
  const value = formData.get(fieldName);
  return typeof value === "string" ? value.trim() : "";
}

type ActionState = {
  error: string;
  orderId: string | null;
};

export async function createOrderAction(
  _prevState: ActionState,
  formData: FormData,
): Promise<ActionState> {
  const itemsField = formData.get("items");

  if (typeof itemsField !== "string") {
    return {
      error: "Your cart data is missing. Please review your cart.",
      orderId: null,
    };
  }

  let items: unknown;

  try {
    items = JSON.parse(itemsField);
  } catch {
    return {
      error: "Your cart data is invalid. Please review your cart.",
      orderId: null,
    };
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
    return {
      error: validation.error.issues[0]?.message ?? "Invalid order details.",
      orderId: null,
    };
  }

  const order = validation.data;

  const menuItems = menuCategories.flatMap((category) => category.items);
  let total = 0;

  for (const item of order.items) {
    const menuItem = menuItems.find((menuItem) => menuItem.id === item.id);

    if (!menuItem) {
      return { error: `Menu item "${item.id}" was not found.`, orderId: null };
    }

    if (!menuItem.availability) {
      return {
        error: `${menuItem.name} is currently unavailable.`,
        orderId: null,
      };
    }

    total += menuItem.price * item.quantity;
  }

  try {
    await connectDB();
    const savedOrder = await Order.create({ ...order, total });
    return { error: "", orderId: savedOrder._id.toString() };
  } catch {
    return {
      error: "Could not create order right now! Please try again later",
      orderId: null,
    };
  }
}
