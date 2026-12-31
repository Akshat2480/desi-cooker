import mongoose, { Schema } from "mongoose";

const orderItemSchema = new Schema(
  {
    id: { type: String, required: true },
    quantity: { type: Number, required: true, min: 1 },
  },
  { _id: false },
);

const orderSchema = new Schema(
  {
    orderType: {
      type: String,
      enum: ["delivery", "pickup", "dine-in"],
      required: true,
    },
    items: {
      type: [orderItemSchema],
      required: true,
      validate: {
        validator: (items: unknown[]) => items.length > 0,
        message: "An order must contain at least one item.",
      },
    },
    name: { type: String, required: true, trim: true },
    phone: { type: String, required: true, trim: true },
    address: { type: String, trim: true },
    landmark: { type: String, trim: true },
    pickupTime: { type: String },
    guests: { type: Number, min: 1 },
    arrivalTime: { type: String },
    notes: { type: String, trim: true, default: "" },
    paymentType: {
      type: String,
      enum: ["pay-in-person"],
      required: true,
    },
    total: { type: Number, required: true, min: 0 },
    status: {
      type: String,
      enum: ["pending", "confirmed", "cancelled"],
      default: "pending",
    },
  },
  { timestamps: true },
);

const Order = mongoose.models.Order || mongoose.model("Order", orderSchema);

export default Order;
