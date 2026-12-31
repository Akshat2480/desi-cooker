"use server";

import Order from "../../models/Order";
import { getPrice } from "./helper";
import connectDB from "./mongodb";

export async function createOrderAction(formData: FormData) {
  const newOrder = Object.fromEntries(formData);
  const items: { id: string; quantity: number }[] = JSON.parse(
    formData.get("items") as string,
  );

  await connectDB();

  let total = 0;
  for (const item of items) {
    const price = getPrice(item.id);

    if (price === undefined) {
      throw new Error(`Menu item "${item.id}" was not found.`);
    }

    total += price * item.quantity;
  }

  await Order.create({ ...newOrder, items, total });
}
