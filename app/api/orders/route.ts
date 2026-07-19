import { NextRequest, NextResponse } from "next/server";
import { z } from "zod";
import { connectDB } from "@/lib/db";
import Order from "@/models/Order";
import { verifySession, SESSION_COOKIE } from "@/lib/session";

const OrderSchema = z.object({
  items: z.array(
    z.object({
      productId: z.string(),
      name: z.string(),
      image: z.string(),
      price: z.number(),
      quantity: z.number().min(1),
    })
  ),
  subtotal: z.number(),
  shippingFee: z.number(),
  tax: z.number().default(0),
  discount: z.number().default(0),
  total: z.number(),
  shippingAddress: z.object({
    name: z.string(),
    line1: z.string(),
    city: z.string(),
    phone: z.string(),
  }),
  paymentMethod: z.enum(["stripe", "paypal", "cod", "bank_transfer"]),
  guestEmail: z.string().email().optional(),
  couponCode: z.string().optional(),
});

export async function POST(req: NextRequest) {
  try {
    const body = await req.json();
    const parsed = OrderSchema.safeParse(body);
    if (!parsed.success) return NextResponse.json({ error: parsed.error.flatten() }, { status: 400 });

    const token = req.cookies.get(SESSION_COOKIE)?.value;
    const session = token ? await verifySession(token) : null;

    if (!process.env.MONGODB_URI) {
      // Demo mode: acknowledge the order without persisting it.
      return NextResponse.json({
        order: { ...parsed.data, id: `DEMO-${Date.now()}`, orderStatus: "processing", paymentStatus: parsed.data.paymentMethod === "cod" ? "pending" : "paid" },
        note: "MONGODB_URI not set — order was not persisted. Add a database to store real orders.",
      });
    }

    await connectDB();
    const order = await Order.create({
      ...parsed.data,
      userId: session?.userId,
      paymentStatus: parsed.data.paymentMethod === "cod" ? "pending" : "paid",
    });
    return NextResponse.json({ order }, { status: 201 });
  } catch (err) {
    return NextResponse.json({ error: "Failed to create order", detail: (err as Error).message }, { status: 500 });
  }
}

export async function GET(req: NextRequest) {
  const token = req.cookies.get(SESSION_COOKIE)?.value;
  const session = token ? await verifySession(token) : null;
  if (!session) return NextResponse.json({ error: "Unauthorized" }, { status: 401 });
  if (!process.env.MONGODB_URI) return NextResponse.json({ orders: [] });

  await connectDB();
  const orders = await Order.find({ userId: session.userId }).sort({ createdAt: -1 }).lean();
  return NextResponse.json({ orders });
}
