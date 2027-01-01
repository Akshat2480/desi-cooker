import { z } from "zod";

const orderItemSchema = z.object({
  id: z.string().trim().min(1, "A cart item is missing its ID."),
  quantity: z.number().int().positive("Item quantity must be a positive whole number."),
});

const commonOrderFields = {
  items: z.array(orderItemSchema).min(1, "Your cart is empty."),
  name: z.string().trim().min(1, "Enter your name.").max(100),
  phone: z.string().regex(/^[6-9]\d{9}$/, "Enter a valid 10-digit phone number."),
  notes: z.string().trim().max(500, "Notes must be 500 characters or less."),
  paymentType: z.literal("pay-in-person"),
};

const timeSchema = z.string().regex(
  /^(?:[01]\d|2[0-3]):[0-5]\d$/,
  "Choose a valid time.",
);

const pickupTimeSchema = timeSchema.refine(
  (time) => time >= "10:00" && time <= "21:00",
  { message: "Pickup time must be between 10:00 AM and 9:00 PM." },
);

export const orderSchema = z.discriminatedUnion("orderType", [
  z.object({
    ...commonOrderFields,
    orderType: z.literal("delivery"),
    address: z.string().trim().min(1, "Enter your delivery address.").max(300),
    landmark: z.string().trim().max(200),
  }),
  z.object({
    ...commonOrderFields,
    orderType: z.literal("pickup"),
    pickupTime: pickupTimeSchema,
  }),
  z.object({
    ...commonOrderFields,
    orderType: z.literal("dine-in"),
    guests: z.number().int().min(1, "Enter at least one guest."),
    arrivalTime: timeSchema,
  }),
]);
