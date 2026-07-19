import { Schema, models, model } from "mongoose";

export interface IOrderItem {
  productId: string;
  name: string;
  image: string;
  price: number;
  quantity: number;
}

const OrderItemSchema = new Schema<IOrderItem>(
  {
    productId: { type: String, required: true },
    name: { type: String, required: true },
    image: { type: String, required: true },
    price: { type: Number, required: true },
    quantity: { type: Number, required: true },
  },
  { _id: false }
);

export interface IOrder {
  _id?: string;
  userId?: string;
  guestEmail?: string;
  items: IOrderItem[];
  subtotal: number;
  shippingFee: number;
  tax: number;
  discount: number;
  total: number;
  shippingAddress: {
    name: string;
    line1: string;
    city: string;
    phone: string;
  };
  paymentMethod: "stripe" | "paypal" | "cod" | "bank_transfer";
  paymentStatus: "pending" | "paid" | "failed" | "refunded";
  orderStatus: "processing" | "shipped" | "out_for_delivery" | "delivered" | "cancelled";
  couponCode?: string;
  createdAt?: Date;
}

const OrderSchema = new Schema<IOrder>(
  {
    userId: { type: String },
    guestEmail: { type: String },
    items: { type: [OrderItemSchema], required: true },
    subtotal: { type: Number, required: true },
    shippingFee: { type: Number, default: 0 },
    tax: { type: Number, default: 0 },
    discount: { type: Number, default: 0 },
    total: { type: Number, required: true },
    shippingAddress: { type: Schema.Types.Mixed, required: true },
    paymentMethod: { type: String, enum: ["stripe", "paypal", "cod", "bank_transfer"], required: true },
    paymentStatus: { type: String, enum: ["pending", "paid", "failed", "refunded"], default: "pending" },
    orderStatus: {
      type: String,
      enum: ["processing", "shipped", "out_for_delivery", "delivered", "cancelled"],
      default: "processing",
    },
    couponCode: { type: String },
  },
  { timestamps: true }
);

export default models.Order || model<IOrder>("Order", OrderSchema);
