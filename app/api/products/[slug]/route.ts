import { NextRequest, NextResponse } from "next/server";
import { connectDB } from "@/lib/db";
import ProductModel from "@/models/Product";
import { getProductBySlug } from "@/data/products";

export async function GET(_req: NextRequest, { params }: { params: { slug: string } }) {
  if (process.env.MONGODB_URI) {
    try {
      await connectDB();
      const doc = await ProductModel.findOne({ slug: params.slug }).lean();
      if (!doc) return NextResponse.json({ error: "Not found" }, { status: 404 });
      return NextResponse.json({ source: "database", product: doc });
    } catch (err) {
      return NextResponse.json({ error: "Database query failed", detail: (err as Error).message }, { status: 500 });
    }
  }
  const product = getProductBySlug(params.slug);
  if (!product) return NextResponse.json({ error: "Not found" }, { status: 404 });
  return NextResponse.json({ source: "mock", product });
}
