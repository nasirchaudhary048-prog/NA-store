import { NextResponse } from "next/server";
import { connectDB } from "@/lib/db";
import CategoryModel from "@/models/Category";
import { categories as mockCategories } from "@/data/categories";

export async function GET() {
  if (process.env.MONGODB_URI) {
    try {
      await connectDB();
      const docs = await CategoryModel.find({}).lean();
      return NextResponse.json({ source: "database", categories: docs });
    } catch (err) {
      return NextResponse.json({ error: "Database query failed", detail: (err as Error).message }, { status: 500 });
    }
  }
  return NextResponse.json({ source: "mock", categories: mockCategories });
}
