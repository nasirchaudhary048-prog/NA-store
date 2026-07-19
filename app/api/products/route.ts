import { NextRequest, NextResponse } from "next/server";
import { connectDB } from "@/lib/db";
import ProductModel from "@/models/Product";
import { products as mockProducts } from "@/data/products";

/**
 * GET /api/products?category=&tag=&q=
 * Reads from MongoDB when MONGODB_URI is configured; otherwise serves the
 * bundled mock catalog so the storefront works out of the box in demo mode.
 */
export async function GET(req: NextRequest) {
  const { searchParams } = new URL(req.url);
  const category = searchParams.get("category");
  const tag = searchParams.get("tag");
  const q = searchParams.get("q");

  if (process.env.MONGODB_URI) {
    try {
      await connectDB();
      const filter: Record<string, unknown> = {};
      if (category) filter.category = category;
      if (tag) filter.tags = tag;
      if (q) filter.name = { $regex: q, $options: "i" };
      const docs = await ProductModel.find(filter).limit(100).lean();
      return NextResponse.json({ source: "database", products: docs });
    } catch (err) {
      return NextResponse.json({ error: "Database query failed", detail: (err as Error).message }, { status: 500 });
    }
  }

  // Demo fallback (no DB configured yet)
  let list = [...mockProducts];
  if (category) list = list.filter((p) => p.category === category);
  if (tag) list = list.filter((p) => p.tags.includes(tag));
  if (q) list = list.filter((p) => p.name.toLowerCase().includes(q.toLowerCase()));
  return NextResponse.json({ source: "mock", products: list });
}

/** POST /api/products — create a product (admin only in a real deployment). */
export async function POST(req: NextRequest) {
  if (!process.env.MONGODB_URI) {
    return NextResponse.json({ error: "Set MONGODB_URI to enable writes." }, { status: 400 });
  }
  try {
    await connectDB();
    const body = await req.json();
    const created = await ProductModel.create(body);
    return NextResponse.json({ product: created }, { status: 201 });
  } catch (err) {
    return NextResponse.json({ error: "Failed to create product", detail: (err as Error).message }, { status: 500 });
  }
}
