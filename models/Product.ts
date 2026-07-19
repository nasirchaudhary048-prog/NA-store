import mongoose, { Schema, models, model } from "mongoose";

export interface IProduct {
  _id?: string;
  name: string;
  slug: string;
  description: string;
  specifications: Record<string, string>;
  price: number;
  compareAtPrice?: number;
  currency: string;
  images: string[];
  video?: string;
  category: string;
  brand?: string;
  colors?: string[];
  sizes?: string[];
  stock: number;
  rating: number;
  reviewCount: number;
  tags: string[]; // e.g. ["best-seller", "new-arrival", "flash-sale", "trending"]
  vendorId?: string;
  createdAt?: Date;
}

const ProductSchema = new Schema<IProduct>(
  {
    name: { type: String, required: true },
    slug: { type: String, required: true, unique: true, index: true },
    description: { type: String, required: true },
    specifications: { type: Schema.Types.Mixed, default: {} },
    price: { type: Number, required: true },
    compareAtPrice: { type: Number },
    currency: { type: String, default: "PKR" },
    images: { type: [String], default: [] },
    video: { type: String },
    category: { type: String, required: true, index: true },
    brand: { type: String },
    colors: { type: [String], default: [] },
    sizes: { type: [String], default: [] },
    stock: { type: Number, default: 0 },
    rating: { type: Number, default: 0 },
    reviewCount: { type: Number, default: 0 },
    tags: { type: [String], default: [] },
    vendorId: { type: String },
  },
  { timestamps: true }
);

export default models.Product || model<IProduct>("Product", ProductSchema);
